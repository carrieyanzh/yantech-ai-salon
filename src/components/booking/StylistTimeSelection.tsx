
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./StylistTimeSelection.module.css";

type Service = {
  id: string;
  name: string;
  price: number;
  minDuration: number;
  maxDuration: number;
};

type Stylist = {
  id: string;
  name: string;
  extraPrice: number;
  description: string;
};

const stylists: Stylist[] = [
  {
    id: "senior",
    name: "Senior Stylist",
    extraPrice: 20,
    description: "Experienced professional",
  },
  {
    id: "master",
    name: "Master Stylist",
    extraPrice: 40,
    description: "Advanced styling expertise",
  },
  {
    id: "creative",
    name: "Creative Director",
    extraPrice: 70,
    description: "Premium creative experience",
  },
  {
    id: "any",
    name: "No preference",
    extraPrice: 0,
    description: "Earliest available slot, base price",
  },
];

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
];

const defaultServices: Service[] = [
  {
    id: "cut-style",
    name: "Cut & Style",
    price: 68,
    minDuration: 45,
    maxDuration: 60,
  },
  {
    id: "hair-care",
    name: "Hair Care & Treatments",
    price: 88,
    minDuration: 45,
    maxDuration: 75,
  },
];

function getNextDates() {
  const dates = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    dates.push({
      value: date.toISOString().slice(0, 10),
      day: date.toLocaleDateString("en-SG", {
        weekday: "short",
      }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-SG", {
        month: "short",
      }),
    });
  }

  return dates;
}

export default function StylistTimeSelection() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [services, setServices] =
    useState<Service[]>(defaultServices);

  const [selectedStylist, setSelectedStylist] =
    useState("master");

  const [selectedDate, setSelectedDate] =
    useState("");

  const [selectedTime, setSelectedTime] =
    useState("2:00 PM");

  const [aiRequest, setAiRequest] = useState(
    "Haircut and a treatment for dry ends, next Saturday afternoon"
  );

  const [aiMessage, setAiMessage] = useState("");

  const [salonName, setSalonName] =
    useState("YanTech Orchard");

  const dates = useMemo(() => getNextDates(), []);

  useEffect(() => {
    setSelectedDate(dates[0]?.value ?? "");

    const salon = searchParams.get("salon");

    if (salon) {
      const names: Record<string, string> = {
        orchard: "YanTech Orchard",
        tampines: "YanTech Tampines",
        jurong: "YanTech Jurong",
      };

      setSalonName(names[salon] ?? salon);
    }

    // Restore services selected on page 2.
    const saved = sessionStorage.getItem(
      "yantech-booking-services"
    );

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed) && parsed.length > 0) {
          const normalized = parsed.map((item: any) => ({
            id: String(item.id ?? item.name),
            name: item.name ?? item.title ?? "Salon Service",
            price: Number(item.price ?? 0),
            minDuration: Number(
              item.minDuration ?? item.durationMin ?? 45
            ),
            maxDuration: Number(
              item.maxDuration ?? item.durationMax ?? 60
            ),
          }));

          setServices(normalized);
        }
      } catch {
        console.error("Unable to restore booking services");
      }
    }
  }, [dates, searchParams]);

  const selectedStylistData = stylists.find(
    (stylist) => stylist.id === selectedStylist
  )!;

  const totalPrice =
    services.reduce((sum, service) => sum + service.price, 0) +
    selectedStylistData.extraPrice;

  const minDuration = services.reduce(
    (sum, service) => sum + service.minDuration,
    0
  );

  const maxDuration = services.reduce(
    (sum, service) => sum + service.maxDuration,
    0
  );

  const handleAI = () => {
    const request = aiRequest.toLowerCase();

    if (request.trim().length === 0) {
      setAiMessage("Please describe your appointment.");
      return;
    }

    if (request.includes("senior")) {
      setSelectedStylist("senior");
    } else if (request.includes("master")) {
      setSelectedStylist("master");
    } else if (
      request.includes("creative director")
    ) {
      setSelectedStylist("creative");
    }

    setAiMessage(
      "Your request has been analysed. Please review your stylist, date and time selections."
    );
  };

  const handleContinue = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select your appointment date and time.");
      return;
    }

    const booking = {
      salon: salonName,
      services,
      stylist: selectedStylistData,
      date: selectedDate,
      time: selectedTime,
      totalPrice,
      minDuration,
      maxDuration,
    };

    sessionStorage.setItem(
      "yantech-booking",
      JSON.stringify(booking)
    );

    router.push(
      `/booking/details?salon=${searchParams.get("salon") ?? "orchard"}`
    );
  };

  return (
    <main className={styles.page}>
      <div className={styles.bookingPanel}>

        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1>Book your visit</h1>
            <p>
              YanTech Hair Salon · Request a time, our team confirms
            </p>
          </div>

          <button
            className={styles.closeButton}
            onClick={() => router.push("/")}
            aria-label="Close booking"
          >
            ×
          </button>
        </header>

        {/* Progress */}
        <div className={styles.progress}>
          {["Services", "Stylist & time", "Your details", "Review & send"].map(
            (step, index) => (
              <div
                key={step}
                className={
                  index === 1
                    ? styles.activeStep
                    : index === 0
                    ? styles.completedStep
                    : styles.progressStep
                }
              >
                <div className={styles.progressLine} />

                <div className={styles.stepLabel}>
                  <span>
                    {index === 0 ? "✓" : index + 1}
                  </span>
                  {step}
                </div>
              </div>
            )
          )}
        </div>

        {/* AI Assistant */}
        <section className={styles.aiBox}>
          <div className={styles.aiHeader}>
            <div className={styles.aiTitle}>
              <span>✦</span>
              <strong>AI Booking Assistant</strong>
              <small>AI</small>
            </div>

            <span className={styles.optional}>
              Optional · You review everything before sending
            </span>
          </div>

          <div className={styles.aiInputRow}>
            <input
              value={aiRequest}
              onChange={(e) => setAiRequest(e.target.value)}
              placeholder="Describe your appointment..."
            />

            <button onClick={handleAI}>
              ✦ Fill in with AI
            </button>
          </div>

          {aiMessage && (
            <p className={styles.aiMessage}>{aiMessage}</p>
          )}
        </section>

        {/* Selected Services */}
        <section className={styles.serviceSummary}>
          <div>
            <small>YOUR SERVICES ({services.length})</small>

            <strong>
              {services.map((service) => service.name).join(" + ")}
            </strong>

            <p>
              {minDuration} – {maxDuration} min in one visit
              {" · "}From S${services.reduce(
                (sum, service) => sum + service.price,
                0
              )}
            </p>
          </div>

          <button
            onClick={() => router.push("/booking/services")}
          >
            Change services
          </button>
        </section>

        {/* Stylist Selection */}
        <section className={styles.section}>
          <div className={styles.sectionLabel}>
            STYLIST LEVEL · PRICE ADDED TO THE SERVICE
          </div>

          <div className={styles.stylistGrid}>
            {stylists.map((stylist) => (
              <button
                key={stylist.id}
                onClick={() => setSelectedStylist(stylist.id)}
                className={
                  selectedStylist === stylist.id
                    ? styles.selectedStylist
                    : styles.stylistCard
                }
              >
                <strong>{stylist.name}</strong>

                <span>
                  {stylist.extraPrice === 0
                    ? "Earliest slot, base price"
                    : `+ S$${stylist.extraPrice}`}
                </span>

                {selectedStylist === stylist.id && (
                  <span className={styles.check}>✓</span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Date Selection */}
        <section className={styles.section}>
          <div className={styles.dateHeader}>
            <div className={styles.sectionLabel}>
              CHOOSE YOUR DATE
            </div>
          </div>

          <div className={styles.dateGrid}>
            {dates.map((date) => (
              <button
                key={date.value}
                onClick={() => setSelectedDate(date.value)}
                className={
                  selectedDate === date.value
                    ? styles.selectedDate
                    : styles.dateCard
                }
              >
                <span>{date.day}</span>
                <strong>{date.number}</strong>
                <small>{date.month}</small>
              </button>
            ))}
          </div>
        </section>

        {/* Time Selection */}
        <section className={styles.section}>
          <div className={styles.sectionLabel}>
            AVAILABLE TIMES · FITS {minDuration} – {maxDuration} MIN
          </div>

          <div className={styles.timeGrid}>
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={
                  selectedTime === time
                    ? styles.selectedTime
                    : styles.timeCard
                }
              >
                {time}
              </button>
            ))}
          </div>

          <p className={styles.holdNotice}>
            We hold this time for 10 minutes while you finish.
            Our team confirms your request.
          </p>
        </section>

        {/* Bottom Navigation */}
        <footer className={styles.bottomBar}>
          <button
            className={styles.backButton}
            onClick={() => router.push("/booking/services")}
          >
            Back
          </button>

          <div className={styles.priceSummary}>
            <strong>Estimated total: S${totalPrice}</strong>
            <span>
              {selectedStylistData.name} · {minDuration}–{maxDuration} min
            </span>
          </div>

          <button
            className={styles.continueButton}
            onClick={handleContinue}
          >
            Continue to details →
          </button>
        </footer>
      </div>
    </main>
  );
}
