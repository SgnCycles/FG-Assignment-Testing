import { gameRules } from "@/data/rules";

export default function Rules() {
  return (
    <div data-testid="rules" className="corner-shape border border-panel-border bg-panel-bg p-4 text-text font-orbitron">
      <ul className="list-disc space-y-2 pl-5 text-left text-sm">
        {gameRules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </div>
  );
}
