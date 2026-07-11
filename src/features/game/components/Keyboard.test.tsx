import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Keyboard } from './Keyboard';

function setup(disabled = false) {
  const onKey = vi.fn();
  const onEnter = vi.fn();
  const onBackspace = vi.fn();
  render(
    <Keyboard
      keyStates={{ A: 'correct', S: 'present', Z: 'absent' }}
      onKey={onKey}
      onEnter={onEnter}
      onBackspace={onBackspace}
      disabled={disabled}
    />,
  );
  return { onKey, onEnter, onBackspace };
}

describe('<Keyboard>', () => {
  it('renders all letter keys plus Enter and Backspace', () => {
    setup();
    expect(screen.getByRole('button', { name: 'Q' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enter' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Backspace' })).toBeInTheDocument();
  });

  it('calls the right handler for a letter, enter and backspace', async () => {
    const user = userEvent.setup();
    const { onKey, onEnter, onBackspace } = setup();
    await user.click(screen.getByRole('button', { name: 'A' }));
    await user.click(screen.getByRole('button', { name: 'Enter' }));
    await user.click(screen.getByRole('button', { name: 'Backspace' }));
    expect(onKey).toHaveBeenCalledWith('A');
    expect(onEnter).toHaveBeenCalledTimes(1);
    expect(onBackspace).toHaveBeenCalledTimes(1);
  });

  it('disables all keys when the game is over', () => {
    setup(true);
    expect(screen.getByRole('button', { name: 'A' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Enter' })).toBeDisabled();
  });
});
