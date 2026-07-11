import { Modal } from '@/components/Modal';

export interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

/** How-to-play explainer, framed for the broadcast audience. */
export function HelpModal({ open, onClose }: HelpModalProps) {
  return (
    <Modal open={open} title="How to play" onClose={onClose}>
      <div className="space-y-3 text-sm text-ink">
        <p>
          Guess the <strong>five-letter broadcast term</strong> in six tries. Every word is real kit
          or terminology from the gallery, MCR, or engineering bay.
        </p>
        <p>After each guess the tiles light up like a signal check:</p>
        <ul className="space-y-2">
          <LegendRow color="bg-correct" text="Right letter, right position — locked on." />
          <LegendRow
            color="bg-present"
            text="Right letter, wrong position — off-air but in the rack."
          />
          <LegendRow color="bg-absent" text="Not in the word — no signal." />
        </ul>
        <p className="text-xs text-ink-muted">
          A fresh <strong>Daily</strong> puzzle drops each day and builds your streak. Prefer to
          drill a discipline? Use Settings to narrow the categories, then play Unlimited or
          Practice.
        </p>
      </div>
    </Modal>
  );
}

function LegendRow({ color, text }: { color: string; text: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] font-mono text-sm font-bold text-black ${color}`}
      >
        A
      </span>
      <span className="text-sm">{text}</span>
    </li>
  );
}
