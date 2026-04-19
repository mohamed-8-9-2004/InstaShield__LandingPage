"use client";

import { FraudSection } from './FraudSection';
import { BudgetSection } from './BudgetSection';

export function DeepDiveSections() {
  return (
    <div className="py-32">
      <FraudSection />
      <BudgetSection />
    </div>
  );
}
