import { CheckCircle2, Circle, Clock3 } from "lucide-react";
import { cx } from "../../utils/format";

interface ProgressTrackerProps {
  currentStep: number;
}

const steps = [
  "Requirement",
  "Site Capture",
  "Option Design",
  "Costing",
  "Customer Review",
  "CPQ Transfer",
];

export function ProgressTracker({ currentStep }: ProgressTrackerProps) {
  return (
    <div className="progress-tracker">
      {steps.map((step, index) => {
        const done = index < currentStep;
        const active = index === currentStep;
        const Icon = done ? CheckCircle2 : active ? Clock3 : Circle;
        return (
          <div key={step} className={cx("progress-step", done && "done", active && "active")}>
            <Icon size={18} />
            <span>{step}</span>
          </div>
        );
      })}
    </div>
  );
}
