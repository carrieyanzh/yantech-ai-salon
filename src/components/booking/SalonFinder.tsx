"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { salons } from "@/data/salons";
import styles from "./SalonFinder.module.css";

type AreaFilter = "All areas" | "Orchard" | "Tampines";

export default function SalonFinder() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [area, setArea] = useState<AreaFilter>("All areas");
  const [selectedSalon, setSelectedSalon] = useState("orchard");
  const [locationMessage, setLocationMessage] = useState("");
  const [enquirySalon, setEnquirySalon] = useState("orchard");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Search and filter salons
  const filteredSalons = useMemo(() => {
    return salons.filter((salon) => {
      const matchesArea =
        area === "All areas" || salon.area === area;

      const keyword = search.toLowerCase().trim();

      const matchesSearch =
        !keyword ||
        salon.name.toLowerCase().includes(keyword) ||
        salon.area.toLowerCase().includes(keyword) ||
        salon.address.toLowerCase().includes(keyword) ||
        salon.postalCode.includes(keyword);

      return matchesArea && matchesSearch;
    });
  }, [search, area]);

  const selected = salons.find(
    (salon) => salon.id === selectedSalon
  );

  // Select salon
  const handleSelectSalon = (id: string) => {
    setSelectedSalon(id);
    setEnquirySalon(id);
  };

  // Go to booking services page
  const handleBooking = (salonId: string) => {
    router.push(`/booking/services?salon=${salonId}`);
  };

  // Use browser location
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage("Geolocation is not supported by your browser.");
      return;
    }

    setLocationMessage("Requesting your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setLocationMessage(
          "Location detected. You can use Google Maps to find nearby salons."
        );

        window.open(
          `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
          "_blank",
          "noopener,noreferrer"
        );
      },
      () => {
        setLocationMessage(
          "Unable to access your location. Please search by area or postcode."
        );
      }
    );
  };

  // Google Maps directions
  const handleDirections = (address: string) => {
    const destination = encodeURIComponent(
      `${address}, Singapore`
    );

    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // WhatsApp
  const handleWhatsApp = (phone: string) => {
    window.open(
      `https://wa.me/65${phone}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Enquiry form
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    // Demo only. Connect this form to a Next.js API later.
  };

  return (
    <main className={styles.page}>
      {/* Salon Finder */}
      <section className={styles.finderSection}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>VISIT US</span>

          <h1>Find a salon near you</h1>

          <p>
            Pick your nearest salon to see its hours and book a visit.
            Your first visit includes a free 15-minute consultation.
          </p>
        </div>

        <div className={styles.finderGrid}>
          {/* Left: Search and salon list */}
          <div className={styles.salonColumn}>
            <div className={styles.searchRow}>
              <div className={styles.searchBox}>
                <span>⌕</span>
                <input
                  type="search"
                  placeholder="Search by area or postcode"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                type="button"
                className={styles.locationButton}
                onClick={handleUseLocation}
              >
                ◎ Use my location
              </button>
            </div>

            {locationMessage && (
              <p className={styles.locationMessage}>
                {locationMessage}
              </p>
            )}

            {/* Area filters */}
            <div className={styles.filters}>
              {(["All areas", "Orchard", "Tampines"] as const).map(
                (filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setArea(filter)}
                    className={
                      area === filter
                        ? styles.activeFilter
                        : styles.filterButton
                    }
                  >
                    {filter}
                  </button>
                )
              )}
            </div>

            <p className={styles.resultCount}>
              {filteredSalons.length} salons · nearest first
            </p>

            {/* Salon cards */}
            <div className={styles.salonList}>
              {filteredSalons.map((salon, index) => {
                const isSelected = selectedSalon === salon.id;

                return (
                  <article
                    key={salon.id}
                    className={
                      isSelected
                        ? styles.selectedCard
                        : styles.salonCard
                    }
                    onClick={() => handleSelectSalon(salon.id)}
                  >
                    <div className={styles.cardHeader}>
                      <div className={styles.salonTitle}>
                        <span
                          className={
                            isSelected
                              ? styles.selectedNumber
                              : styles.number
                          }
                        >
                          {index + 1}
                        </span>

                        <h2>{salon.name}</h2>
                      </div>

                      {index === 0 && (
                        <span className={styles.openBadge}>
                          Open now · until {salon.closingTime}
                        </span>
                      )}
                    </div>

                    <div className={styles.salonInfo}>
                      <p>
                        {salon.address}, Singapore {salon.postalCode}
                      </p>

                      <p>
                        {salon.phone} · {salon.email}
                      </p>

                      <p>{salon.openingHours}</p>
                    </div>

                    {isSelected ? (
                      <div className={styles.cardActions}>
                        <button
                          type="button"
                          className={styles.primaryButton}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBooking(salon.id);
                          }}
                        >
                          Book here
                        </button>

                        <button
                          type="button"
                          className={styles.secondaryButton}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDirections(salon.address);
                          }}
                        >
                          Get directions
                        </button>

                        <button
                          type="button"
                          className={styles.secondaryButton}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleWhatsApp(salon.phone);
                          }}
                        >
                          WhatsApp
                        </button>
                      </div>
                    ) : (
                      <div className={styles.cardFooter}>
                        <span>{salon.distance}</span>
                      </div>
                    )}
                  </article>
                );
              })}

              {filteredSalons.length === 0 && (
                <div className={styles.emptyState}>
                  No salons found. Try another area or postcode.
                </div>
              )}
            </div>
          </div>

          {/* Right: Map-style panel */}
          <div className={styles.mapPanel}>
            <div className={styles.mapGrid}>
              {filteredSalons.map((salon, index) => (
                <button
                  key={salon.id}
                  type="button"
                  className={
                    selectedSalon === salon.id
                      ? styles.activeMarker
                      : styles.marker
                  }
                  style={{
                    left: salon.mapPosition.left,
                    top: salon.mapPosition.top,
                  }}
                  onClick={() => handleSelectSalon(salon.id)}
                  aria-label={`Select ${salon.name}`}
                  title={salon.name}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <span className={styles.mapCaption}>
              Map illustration · Select a pin to choose a salon
            </span>
          </div>
        </div>

        {/* Selected salon summary */}
        {selected && (
          <div className={styles.selectedSummary}>
            <div>
              <span className={styles.eyebrow}>YOUR SELECTED SALON</span>
              <h2>{selected.name}</h2>
              <p>
                {selected.address}, Singapore {selected.postalCode}
              </p>
            </div>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => handleBooking(selected.id)}
            >
              Book an appointment
            </button>
          </div>
        )}
      </section>

      {/* Enquiry form */}
      <section className={styles.enquirySection}>
        <h2>Send an enquiry</h2>

        <p>
          Questions about colour, bridal appointments or special
          haircare? We usually reply within one business day.
        </p>

        {submitted ? (
          <div className={styles.successMessage}>
            Thank you, {customerName}. Your enquiry has been prepared.
            Connect this form to your backend to send it to the salon.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <label>
                Which salon?
                <select
                  value={enquirySalon}
                  onChange={(e) => setEnquirySalon(e.target.value)}
                >
                  {salons.map((salon) => (
                    <option key={salon.id} value={salon.id}>
                      {salon.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Your name
                <input
                  type="text"
                  placeholder="e.g. Maya Lim"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </label>

              <label>
                Email or WhatsApp
                <input
                  type="text"
                  placeholder="maya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            </div>

            <label className={styles.messageLabel}>
              Your message
              <textarea
                placeholder="Tell us what you are looking for"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            <div className={styles.formActions}>
              <button
                type="submit"
                className={styles.primaryButton}
              >
                Send message
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => {
                  const salon = salons.find(
                    (s) => s.id === enquirySalon
                  );

                  if (salon) handleWhatsApp(salon.phone);
                }}
              >
                Chat on WhatsApp
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}