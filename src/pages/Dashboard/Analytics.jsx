import { Suspense } from "react";
import PeriodComparison from "../../components/widgets/PeriodComparison";
import AsyncDataWidget from "../../components/widgets/AsyncDataWidget";

export default function Analytics() {
  return (
    <div className="analytics-grid">
      <PeriodComparison />
      <Suspense fallback={<div>Завантаження async даних...</div>}>
        <AsyncDataWidget />
      </Suspense>
    </div>
  );
}
