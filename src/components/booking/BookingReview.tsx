
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./BookingReview.module.css";

interface BookingService {
  id: string;
  name: string;
  price: number;
  minDuration?: number;
  maxDuration?: number;
}

interface BookingStylist {
  id: string;
  name: string;
  extraPrice?: number;
  description?: string;
}

interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

interface BookingData {
  salon?: string;
  services?: BookingService[];
  stylist?: BookingStylist;
  date?: string;
  time?: string;
  totalPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  customer?: CustomerDetails;
  status?: string;
  bookingReference?: string;
}

const salonNames: Record<string, string> = {
  orchard: "Orchard",
  tampines: "Tampines",
  jurong: "Jurong",
};

function formatDate(dateValue?: string) {
  if (!dateValue) return "Not selected";

  const date = new Date(`${dateValue}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString("en-SG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-SG", {
    style: "currency",
    currency: "SGD",
    minimumFractionDigits: 2,
  }).format(price);
}

export default function BookingReview() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const salonId = searchParams.get("salon") ?? "orchard";

  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const savedBooking = sessionStorage.getItem("yantech-booking");

      if (!savedBooking) {
        setError("We couldn't find your booking information.");
        return;
      }

      const parsedBooking: BookingData = JSON.parse(savedBooking);
      setBooking(parsedBooking);
    } catch {
      setError("Your booking information could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  const services = booking?.services ?? [];
  const stylistExtraPrice = booking?.stylist?.extraPrice ?? 0;

  const calculatedTotal =
    services.reduce((sum, service) => sum + service.price, 0) +
    stylistExtraPrice;

  const totalPrice = booking?.totalPrice ?? calculatedTotal;

  const handleConfirm = () => {
    if (!booking?.customer || !booking.services?.length) {
      setError("Please complete your booking details before confirming.");
      return;
    }

    if (!booking.date || !booking.time || !booking.stylist) {
      setError("Your stylist or appointment time is missing. Please review your selection.");
      return;
    }

    try {
      const bookingReference = `YT-${Date.now()}`;

      const confirmedBooking: BookingData = {
        ...booking,
        status: "confirmed",
        bookingReference,
      };

      sessionStorage.setItem(
        "yantech-booking",
        JSON.stringify(confirmedBooking)
      );

      router.push(
        `/booking/confirmation?salon=${encodeURIComponent(salonId)}`
      );
    } catch {
      setError("Unable to confirm your booking. Please try again.");
    }
  };

  if (loading) {
    return <main className={styles.page}>Loading your booking...</main>;
  }

  if (error && !booking) {
    return (
      <main className={styles.page}>
        <div className={styles.messageCard}>
          <h1>Booking information unavailable</h1>
          <p>{error}</p>
          <button onClick={() => router.push("/booking")}>
            Start a new booking
          </button>
        </div>
      </main>
    );
  }

  if (!booking) return null;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>ALMOST THERE</p>
          <h1>Review Your Booking</h1>
          <p className={styles.subtitle}>
            Please check your appointment details before confirming.
          </p>
        </header>

        <div className={styles.progress}>
          <div className={styles.progressLine}>
            <span />
          </div>
          <div className={styles.steps}>
            <span>01 Salon</span>
            <span>02 Services</span>
            <span>03 Stylist & Time</span>
            <span>04 Your Details</span>
            <strong>05 Review</strong>
          </div>
        </div>

        <div className={styles.layout}>
          <div className={styles.reviewColumn}>
            <section className={styles.card}>
              <div className={styles.cardHeading}>
                <div>
                  <span className={styles.sectionLabel}>01 / LOCATION</span>
                  <h2>Salon</h2>
                </div>
                <button
                  className={styles.editButton}
                  onClick={() => router.push("/booking")}
                >
                  Edit
                </button>
              </div>

              <p className={styles.primaryValue}>
                {salonNames[booking.salon ?? salonId] ??
                  booking.salon ??
                  salonNames[salonId] ??
                  "Selected salon"}
              </p>
            </section>

            <section className={styles.card}>
              <div className={styles.cardHeading}>
                <div>
                  <span className={styles.sectionLabel}>02 / TREATMENTS</span>
                  <h2>Selected Services</h2>
                </div>
                <button
                  className={styles.editButton}
                  onClick={() =>
                    router.push(
                      `/booking/services?salon=${encodeURIComponent(salonId)}`
                    )
                  }
                >
                  Edit
                </button>
              </div>

              {services.length > 0 ? (
                <div className={styles.serviceList}>
                  {services.map((service) => (
                    <div className={styles.serviceRow} key={service.id}>
                      <div>
                        <strong>{service.name}</strong>
                        {service.minDuration !== undefined && (
                          <span className={styles.muted}>
                            {service.minDuration}
                            {service.maxDuration &&
                            service.maxDuration !== service.minDuration
                              ? `–${service.maxDuration}`
                              : ""}
                            {" "}mins
                          </span>
                        )}
                      </div>
                      <strong>{formatPrice(service.price)}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.muted}>No services selected.</p>
              )}
            </section>

            <section className={styles.card}>
              <div className={styles.cardHeading}>
                <div>
                  <span className={styles.sectionLabel}>03 / APPOINTMENT</span>
                  <h2>Stylist & Time</h2>
                </div>
                <button
                  className={styles.editButton}
                  onClick={() =>
                    router.push(
                      `/booking/stylist?salon=${encodeURIComponent(salonId)}`
                    )
                  }
                >
                  Edit
                </button>
              </div>

              <div className={styles.detailGrid}>
                <div>
                  <span className={styles.muted}>Stylist</span>
                  <strong>{booking.stylist?.name ?? "Not selected"}</strong>
                </div>
                <div>
                  <span className={styles.muted}>Date</span>
                  <strong>{formatDate(booking.date)}</strong>
                </div>
                <div>
                  <span className={styles.muted}>Time</span>
                  <strong>{booking.time ?? "Not selected"}</strong>
                </div>
              </div>

              {stylistExtraPrice > 0 && (
                <div className={styles.extraPrice}>
                  Stylist additional fee
                  <strong>{formatPrice(stylistExtraPrice)}</strong>
                </div>
              )}
            </section>

            <section className={styles.card}>
              <div className={styles.cardHeading}>
                <div>
                  <span className={styles.sectionLabel}>04 / CUSTOMER</span>
                  <h2>Your Details</h2>
                </div>
                <button
                  className={styles.editButton}
                  onClick={() =>
                    router.push(
                      `/booking/details?salon=${encodeURIComponent(salonId)}`
                    )
                  }
                >
                  Edit
                </button>
              </div>

              <div className={styles.customerDetails}>
                <div>
                  <span className={styles.muted}>Full Name</span>
                  <strong>{booking.customer?.fullName ?? "Not provided"}</strong>
                </div>
                <div>
                  <span className={styles.muted}>Email</span>
                  <strong>{booking.customer?.email ?? "Not provided"}</strong>
                </div>
                <div>
                  <span className={styles.muted}>Mobile</span>
                  <strong>{booking.customer?.phone ?? "Not provided"}</strong>
                </div>
                {booking.customer?.notes && (
                  <div>
                    <span className={styles.muted}>Special Requests</span>
                    <p>{booking.customer.notes}</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside className={styles.summary}>
            <p className={styles.sectionLabel}>YOUR APPOINTMENT</p>
            <h2>Booking Summary</h2>

            <div className={styles.summaryDate}>
              <span className={styles.summaryIcon}>✦</span>
              <div>
                <strong>{formatDate(booking.date)}</strong>
                <span>{booking.time ?? "Time not selected"}</span>
              </div>
            </div>

            <div className={styles.summaryDivider} />

            <div className={styles.summaryLine}>
              <span>Services ({services.length})</span>
              <strong>
                {formatPrice(
                  services.reduce((sum, service) => sum + service.price, 0)
                )}
              </strong>
            </div>

            {stylistExtraPrice > 0 && (
              <div className={styles.summaryLine}>
                <span>Stylist fee</span>
                <strong>{formatPrice(stylistExtraPrice)}</strong>
              </div>
            )}

            <div className={styles.summaryDivider} />

            <div className={styles.totalLine}>
              <span>Total</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <p className={styles.taxNote}>
              Prices are shown in Singapore Dollars (SGD).
            </p>

            {error && <p className={styles.error}>{error}</p>}

            <button
              className={styles.confirmButton} onClick={handleConfirm}>
              Confirm Booking <span>→</span>
            </button>

            <p className={styles.terms}>
              By confirming, you agree to the salon’s booking terms and
              appointment policy.
            </p>
          </aside>
        </div>

        <div className={styles.bottomActions}>
          <button
            className={styles.backButton}
            onClick={() =>
              router.push(
                `/booking/details?salon=${encodeURIComponent(salonId)}`
              )
            }
          >
            ← Back to Your Details
          </button>
        </div>
      </div>
    </main>
  );
}
