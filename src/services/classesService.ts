
import type { FitnessClass } from '../types';

export async function getClasses(): Promise<FitnessClass[]> {
  const response = await fetch('/data/classes.json');

  if (!response.ok) {
    throw new Error('Failed to fetch fitness classes');
  }

  const classes: FitnessClass[] = await response.json();

  return classes;
}
