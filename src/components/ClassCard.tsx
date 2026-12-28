
import type { FitnessClass } from '../types';

interface ClassCardProps {
  fitnessClass: FitnessClass;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

function ClassCard({
  fitnessClass,
  actionLabel,
  onAction,
  disabled = false,
  children,
}: ClassCardProps) {
  return (
    <article className="class-card">
      <h2>{fitnessClass.name}</h2>

      <p>{fitnessClass.description}</p>
      <p>Trainer: {fitnessClass.trainer}</p>
      <p>Duration: {fitnessClass.duration} minutes</p>
      <p>Difficulty: {fitnessClass.difficulty}</p>
      <p>Date: {fitnessClass.date}</p>
      <p>Time: {fitnessClass.time}</p>

      <p>
        Available spaces:{' '}
        {fitnessClass.capacity - fitnessClass.bookedCount}
      </p>

      {children}

      <button
        className="book-button"
        onClick={onAction}
        disabled={disabled}
      >
        {actionLabel}
      </button>
    </article>
  );
}

export default ClassCard;
