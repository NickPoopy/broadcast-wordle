import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tile } from './Tile';

describe('<Tile>', () => {
  it('renders the letter', () => {
    render(<Tile letter="A" state="filled" index={0} revealed={false} animate={false} />);
    expect(screen.getByText('A')).toBeInTheDocument();
  });

  it('announces its scored state to assistive tech', () => {
    render(<Tile letter="A" state="correct" index={0} revealed animate={false} />);
    expect(screen.getByLabelText('A, correct')).toBeInTheDocument();
  });

  it('labels an empty cell as empty', () => {
    render(<Tile letter="" state="empty" index={0} revealed={false} animate={false} />);
    expect(screen.getByLabelText('empty')).toBeInTheDocument();
  });

  it('describes present and absent states', () => {
    const { rerender } = render(
      <Tile letter="B" state="present" index={1} revealed animate={false} />,
    );
    expect(screen.getByLabelText('B, wrong position')).toBeInTheDocument();
    rerender(<Tile letter="C" state="absent" index={2} revealed animate={false} />);
    expect(screen.getByLabelText('C, not in word')).toBeInTheDocument();
  });
});
