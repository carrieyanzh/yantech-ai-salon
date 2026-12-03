"use client";

import { useState } from "react";

export default function BookingWizard() {
  const [step, setStep] = useState(1);

  const [booking, setBooking] = useState({
    salon: "orchard",
    services: [],
    stylist: "",
    date: "",
    time: "",
    customerName: "",
    whatsapp: "",
    hairNotes: "",
  });

  return (
    <main>
      <h1>Book your visit</h1>

      {step === 1 && <div>Services Selection</div>}

      {step === 2 && <div>Stylist & Time</div>}

      {step === 3 && <div>Customer Details</div>}

      {step === 4 && <div>Review & Send</div>}

      <button
        onClick={() => setStep((s) => Math.max(1, s - 1))}
        disabled={step === 1}
      >
        Back
      </button>

      <button
        onClick={() => setStep((s) => Math.min(4, s + 1))}
        disabled={step === 4}
      >
        Continue
      </button>
    </main>
  );
}