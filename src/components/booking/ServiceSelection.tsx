"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ServiceSelection.module.css";

type Category =
  | "All"
  | "Cut & Style"
  | "Colour"
  | "Treatments"
  | "Other";

interface Service {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  description: string;
  durationMin: number;
  durationMax: number;
  price: number;
  details: string;
}

const salons: Record<
  string,
  { name: string; address: string }
> = {
  orchard: {
    name: "YanTech Orchard",
    address: "12 Orchard Lane #02-14, Singapore 238000",
  },
  tampines: {
    name: "YanTech Tampines",
    address: "10 Tampines Hub #03-22, Singapore 529000",
  },
  jurong: {
    name: "YanTech Jurong",
    address: "63 Jurong Gateway #01-08, Singapore 608000",
  },
};

const services: Service[] = [
  {
    id: "cut-style",
    name: "Cut & Style",
    category: "Cut & Style",
    description: "Consultation, precision cut and finish",
    durationMin: 45,
    durationMax: 60,
    price: 68,
    details:"Includes a personalised consultation, professional haircut, wash and styling.",
  },
  {
    id: "fringe-trim",
    name: "Fringe & Trim",
    category: "Cut & Style",
    description: "Quick tidy-up between cuts",
    durationMin: 15,
    durationMax: 20,
    price: 25,
    details:
      "A quick fringe adjustment or trim to maintain your hairstyle.",
  },
  {
    id: "colour-highlights",
    name: "Colour & Highlights",
    category: "Colour",
    description: "Balayage to full glossy colour",
    durationMin: 90,
    durationMax: 150,
    price: 180,
    details:
      "Professional hair colouring, highlights and personalised colour consultation.",
  },
  {
    id: "root-touchup",
    name: "Root Touch-up",
    category: "Colour",
    description: "Regrowth colour matching",
    durationMin: 60,
    durationMax: 90,
    price: 110,
    details:
      "Refresh your roots with a colour matched to your existing hairstyle.",
  },
  {
    id: "hair-care",
    name: "Hair Care & Treatments",
    category: "Treatments",
    description: "Restorative mask and scalp massage",
    durationMin: 45,
    durationMax: 75,
    price: 88,
    details:
      "A restorative treatment designed to improve hair softness and manageability.",
  },
  {
    id: "scalp-spa",
    name: "Scalp Spa",
    category: "Treatments",
    description: "Deep cleanse and massage",
    durationMin: 30,
    durationMax: 45,
    price: 78,
    details:
      "A relaxing scalp cleansing experience with a gentle massage.",
  },
  {
    id: "special-styling",
    name: "Special Occasion Styling",
    category: "Other",
    description: "Professional styling for special occasions",
    durationMin: 60,
    durationMax: 90,
    price: 120,
    details:
      "A customised hairstyle for parties, celebrations and special occasions.",
  },
];

const categories: Category[] = [
  "All",
  "Cut & Style",
  "Colour",
  "Treatments",
  "Other",
];

export default function ServiceSelection({
  salonId,
}: {
  salonId: string;
}) {
  const router = useRouter();

  const salon = salons[salonId] ?? salons.orchard;

  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All");

  const [search, setSearch] = useState("");

  const [selectedServices, setSelectedServices] =
    useState<string[]>([]);

  const [expandedService, setExpandedService] =
    useState<string | null>(null);

  const [aiPrompt, setAiPrompt] = useState("");

  const [aiMessage, setAiMessage] = useState("");

  // Filter services
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" ||
        service.category === selectedCategory;

      const matchesSearch =
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  // Selected service objects
  const selectedItems = services.filter((service) =>
    selectedServices.includes(service.id)
  );

  // Calculate total duration
  const totalMin = selectedItems.reduce(
    (total, service) => total + service.durationMin,
    0
  );

  const totalMax = selectedItems.reduce(
    (total, service) => total + service.durationMax,
    0
  );

  // Calculate total price
  const totalPrice = selectedItems.reduce(
    (total, service) => total + service.price,
    0
  );

  // Select / deselect service
  function toggleService(id: string) {
    setSelectedServices((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 3) {
        setAiMessage("You can select up to 3 services per visit.");
        return current;
      }

      setAiMessage("");
      return [...current, id];
    });
  }

  // Simple frontend demo, not a real AI integration
  function handleAI() {
    const prompt = aiPrompt.toLowerCase();

    const matched: string[] = [];

    if (prompt.includes("haircut") || prompt.includes("cut")) {
      matched.push("cut-style");
    }

    if (prompt.includes("colour") || prompt.includes("color")) {
      matched.push("colour-highlights");
    }

    if (
      prompt.includes("treatment") ||
      prompt.includes("dry") ||
      prompt.includes("damage")
    ) {
      matched.push("hair-care");
    }

    if (prompt.includes("fringe")) {
      matched.push("fringe-trim");
    }

    if (matched.length === 0) {
      setAiMessage(
        "Please describe a haircut, colour or treatment."
      );
      return;
    }

    setSelectedServices(matched.slice(0, 3));
    setAiMessage(
      "Suggested services added. Please review your selection."
    );
  }

  function handleContinue() {
    if (selectedServices.length === 0) {
      setAiMessage("Please select at least one service.");
      return;
    }

    // const query = new URLSearchParams({
    //   salon: salonId,
    //   services: selectedServices.join(","),
    // });

    sessionStorage.setItem(
    "yantech-booking-services",
    JSON.stringify(selectedServices)
  );

    //router.push(`/booking/stylist?${query.toString()}`);
     router.push("/booking/stylist?salon=orchard");
  }

  return (
    <main className={styles.page}>
      <section className={styles.bookingPanel}>

        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1>Book your visit</h1>
            <p>
              YanTech Hair Salon · Request a time,
              our team confirms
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
                className={`${styles.progressStep} ${
                  index === 0 ? styles.activeStep : ""
                }`}
              >
                <div className={styles.progressLine} />

                <div className={styles.stepLabel}>
                  <span>{index + 1}</span>
                  {step}
                </div>
              </div>
            )
          )}
        </div>

        {/* Selected salon */}
        <div className={styles.salonCard}>
          <div className={styles.salonIcon}>⌖</div>

          <div className={styles.salonInfo}>
            <small>YOUR SALON</small>
            <strong>{salon.name}</strong>
            <p>{salon.address} · Open now</p>
          </div>

          <button
            className={styles.outlineButton}
            onClick={() => router.push("/booking")}
          >
            Change salon⌄
          </button>
        </div>

        {/* AI Assistant */}
        <section className={styles.aiBox}>
          <div className={styles.aiTitle}>
            <span>✦</span>
            <strong>AI Booking Assistant</strong>
            <small>AI</small>
          </div>

          <p>
            Tell us what you want. We'll suggest suitable services.
          </p>

          <div className={styles.aiInputRow}>
            <input
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. Haircut and a treatment for dry ends"
            />

            <button onClick={handleAI}>
              ✦ Fill with AI
            </button>
          </div>

          {aiMessage && (
            <p className={styles.aiMessage}>{aiMessage}</p>
          )}
        </section>

        {/* Categories and search */}
        <div className={styles.filterRow}>
          <div className={styles.categories}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? styles.activeCategory
                    : ""
                }
              >
                {category}
              </button>
            ))}
          </div>

          <input
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="⌕  Search services"
          />
        </div>

        <div className={styles.helperRow}>
          <span>Choose one or more. Up to 3 per visit.</span>
          <span>Not sure? Ask the AI Hair Consultant</span>
        </div>

        {/* Service list */}
        <section className={styles.serviceList}>
          {filteredServices.map((service) => {
            const selected = selectedServices.includes(service.id);

            return (
              <article
                key={service.id}
                className={`${styles.serviceCard} ${
                  selected ? styles.selectedCard : ""
                }`}
              >
                <label className={styles.serviceMain}>
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleService(service.id)}
                  />

                  <div className={styles.serviceName}>
                    <strong>{service.name}</strong>

                    {selected && (
                      <span className={styles.suggested}>
                        ✓ Selected
                      </span>
                    )}

                    <p>
                      {service.category} · {service.description}
                    </p>
                  </div>
                </label>

                <span className={styles.duration}>
                  {service.durationMin} – {service.durationMax} min
                </span>

                <strong className={styles.price}>
                  From S${service.price}
                </strong>

                <button
                  className={styles.detailsButton}
                  onClick={() =>
                    setExpandedService(
                      expandedService === service.id
                        ? null
                        : service.id
                    )
                  }
                >
                  Details
                </button>

                {expandedService === service.id && (
                  <p className={styles.serviceDetails}>
                    {service.details}
                  </p>
                )}
              </article>
            );
          })}

          {filteredServices.length === 0 && (
            <p className={styles.emptyMessage}>
              No services found. Try another search.
            </p>
          )}
        </section>

        {/* Bottom summary */}
        <footer className={styles.bottomBar}>
          <div className={styles.summary}>
            <strong>
              {selectedItems.length} selected
              {selectedItems.length > 0 &&
                `: ${selectedItems.map((s) => s.name).join(" + ")}`}
            </strong>

            <p>
              {selectedItems.length > 0
                ? `${totalMin} – ${totalMax} min in one visit · From S$${totalPrice}`
                : "Please select your services"}
            </p>
          </div>

          <button
            disabled={selectedItems.length === 0}
            onClick={handleContinue}
          >
            Continue to stylist & time →
          </button>
        </footer>

      </section>
    </main>
  );
}