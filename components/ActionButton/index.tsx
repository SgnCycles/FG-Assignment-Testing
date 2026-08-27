type ActionButtonProps = {
  name: string;
  onClickFunction: () => void;
};

export default function ActionButton({ name, onClickFunction }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClickFunction}
      className="corner-shape border-2 border-btn-border bg-btn-bg px-8 py-3 text-sm text-btn-text uppercase tracking-widest font-orbitron hover:bg-btn-bg-hover hover:text-btn-text-hover"
    >
      {name}
    </button>
  );
}
