import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import type { StoragePort } from '@/persistence/port';
import { GameRepository } from '@/persistence/repository';
import { __setRepository, useGameStore } from '@/state/gameStore';
import { Game } from './Game';

class MemoryPort implements StoragePort {
  private map = new Map<string, unknown>();
  async get<T>(key: string): Promise<T | null> {
    return (this.map.get(key) as T) ?? null;
  }
  async set<T>(key: string, value: T): Promise<void> {
    this.map.set(key, value);
  }
  async remove(key: string): Promise<void> {
    this.map.delete(key);
  }
}

async function type(user: ReturnType<typeof userEvent.setup>, word: string) {
  for (const ch of word) {
    await user.click(screen.getByRole('button', { name: ch }));
  }
}

describe('<Game> integration', () => {
  beforeEach(() => {
    __setRepository(new GameRepository(new MemoryPort()));
    useGameStore.setState({ hydrated: false });
  });

  it('hydrates and renders the board and keyboard', async () => {
    render(<Game />);
    expect(await screen.findByRole('grid', { name: /guess grid/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enter' })).toBeInTheDocument();
  });

  it('reflects typed letters on the board', async () => {
    const user = userEvent.setup();
    render(<Game />);
    await screen.findByRole('grid', { name: /guess grid/i });
    await type(user, 'AUDIO');
    expect(screen.getByLabelText('A, filled')).toBeInTheDocument();
    expect(screen.getByLabelText('O, filled')).toBeInTheDocument();
  });

  it('plays a full winning round through the store', async () => {
    const user = userEvent.setup();
    render(<Game />);
    await screen.findByRole('grid', { name: /guess grid/i });

    // Pin a known solution so the round is deterministic.
    act(() => {
      useGameStore.setState({
        mode: 'unlimited',
        solution: 'AUDIO',
        puzzleNumber: null,
        guesses: [],
        currentInput: '',
        status: 'playing',
      });
    });

    await type(user, 'AUDIO');
    await user.click(screen.getByRole('button', { name: 'Enter' }));

    expect(await screen.findByText(/on air — solved/i)).toBeInTheDocument();
    expect(screen.getByText('AUDIO', { selector: 'strong' })).toBeInTheDocument();
  });

  it('shows a validation message for an invalid word', async () => {
    const user = userEvent.setup();
    render(<Game />);
    await screen.findByRole('grid', { name: /guess grid/i });
    await type(user, 'ZZZZZ');
    await user.click(screen.getByRole('button', { name: 'Enter' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/not in word list/i));
  });
});
