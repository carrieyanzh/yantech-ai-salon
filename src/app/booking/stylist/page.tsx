import { Suspense } from "react";
import StylistTimeSelection from
  "@/components/booking/StylistTimeSelection";

export default function StylistPage() {
  return (
    <Suspense fallback={<div>Loading booking...</div>}>
      <StylistTimeSelection />
    </Suspense>
  );
}