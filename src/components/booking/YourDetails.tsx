
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./YourDetails.module.css";

interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

interface BookingData {
  salon?: string;
  services?: Array<{
    id: string;
    name: string;
    price: number;
    minDuration: number;
    maxDuration: number;
  }>;
  stylist?: {
    id: string;
    name: string;
    extraPrice: number;
    description: string;
  };
  date?: string;
  time?: string;
  totalPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  customer?: CustomerDetails;
}

export default function YourDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const salonId = searchParams.get("salon") ?? "orchard";

  const [formData, setFormData] = useState<CustomerDetails>({
    fullName: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [error, setError] = useState("");

  const handleChange = (
    field: keyof CustomerDetails,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleContinue = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      const savedBooking = sessionStorage.getItem("yantech-booking");

      if (!savedBooking) {
        setError("Your booking information could not be found. Please start again.");
        return;
      }

      const booking: BookingData = JSON.parse(savedBooking);

      const updatedBooking: BookingData = {
        ...booking,
        customer: {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          notes: formData.notes.trim(),
        },
      };

      sessionStorage.setItem(
        "yantech-booking",
        JSON.stringify(updatedBooking)
      );

      router.push(`/booking/review?salon=${encodeURIComponent(salonId)}`);
    } catch {
      setError("Unable to save your details. Please try again.");
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>YOUR APPOINTMENT</p>
          <h1>Your Details</h1>
          <p className={styles.subtitle}>
            Just a few details so we can prepare for your visit.
          </p>
        </div>

        <div className={styles.progress}>
          <div className={styles.progressLine}>
            <span className={styles.progressActive} />
          </div>
          <div className={styles.steps}>
            <span>01 Salon</span>
            <span>02 Services</span>
            <span>03 Stylist & Time</span>
            <strong>04 Your Details</strong>
            <span>05 Review</span>
          </div>
        </div>

        <div className={styles.content}>
          <section className={styles.formSection}>
            <div className={styles.sectionHeading}>
              <span className={styles.sectionNumber}>04</span>
              <div>
                <h2>Tell us about yourself</h2>
                <p>
                  We’ll use these details to manage your appointment.
                </p>
              </div>
            </div>

            <form onSubmit={handleContinue} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="fullName">
                  Full Name <span>*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleChange("fullName", e.target.value)
                  }
                  autoComplete="name"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email">
                  Email Address <span>*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  autoComplete="email"
                  required
                />
                <small>Your appointment details will be sent here.</small>
              </div>

              <div className={styles.field}>
                <label htmlFor="phone">
                  Mobile Number <span>*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+65 9123 4567"
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value)
                  }
                  autoComplete="tel"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="notes">
                  Anything we should know? <span className={styles.optional}>(Optional)</span>
                </label>
                <textarea
                  id="notes"
                  placeholder="Tell us about your hair preferences, requests or anything you'd like your stylist to know..."
                  rows={5}
                  value={formData.notes}
                  onChange={(e) =>
                    handleChange("notes", e.target.value)
                  }
                />
              </div>

              {error && <p className={styles.error}>{error}</p>}

              <div className={styles.privacyNote}>
                <span>✦</span>
                <p>
                  Your information is only used to manage your appointment
                  and provide a better salon experience.
                </p>
              </div>

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.backButton}
                  onClick={() => router.back()}
                >
                  Back
                </button>

                <button type="submit" className={styles.continueButton}>
                  Continue to Review <span>→</span>
                </button>
              </div>
            </form>
          </section>

          <aside className={styles.sideNote}>
            <div className={styles.sideIcon}>✦</div>
            <h3>A little preparation makes all the difference.</h3>
            <p>
              Share any preferences or special requests with us.
              Your stylist can review them before your appointment.
            </p>
            <div className={styles.sideDivider} />
            <p className={styles.sideQuote}>
              “A little more care. A lot more confidence.”
            </p>
            <span className={styles.sideBrand}>THE YANTECH EXPERIENCE</span>
          </aside>
        </div>
      </div>
    </main>
  );
}
