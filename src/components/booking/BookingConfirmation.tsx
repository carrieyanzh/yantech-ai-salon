
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./BookingConfirmation.module.css";

interface BookingService {
  id: string;
  name: string;
  price: number;
  minDuration?: number;
  maxDuration?: number;
}

interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

interface Stylist {
  id?: string;
  name: string;
  extraPrice?: number;
  description?: string;
}

interface BookingData {
  salon?: string;
  services?: BookingService[];
  stylist?: Stylist;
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

export default function BookingConfirmation() {
  const router = useRouter();

  const [booking, setBooking] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedBooking = sessionStorage.getItem("yantech-booking");

    if (savedBooking) {
      try {
        const parsedBooking: BookingData = JSON.parse(savedBooking);
        setBooking(parsedBooking);
      } catch {
        setBooking(null);
      }
    }

    setLoading(false);
  }, []);

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(`${date}T12:00:00`);

    return parsedDate.toLocaleDateString("en-SG", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <main className={styles.page}>
        <p className={styles.loading}>Loading your appointment...</p>
      </main>
    );
  }

  if (!booking || !booking.bookingReference) {
    return (
      <main className={styles.page}>
        <div className={styles.missing}>
          <h1>Booking information not found</h1>
          <p>
            We could not find your appointment details.
            Please return to the booking page.
          </p>
          <button
            onClick={() => router.push("/booking")}
            className={styles.primaryButton}
          >
            Back to Booking
          </button>
        </div>
      </main>
    );
  }

  const salonName =
    salonNames[booking.salon ?? ""] ?? booking.salon ?? "YanTech Salon";

  return (
    <main className={styles.page}>
      <div className={styles.container}>

        {/* Success Header */}
        <section className={styles.successHeader}>
          <div className={styles.successIcon}>
            <svg
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="26"
                cy="26"
                r="24"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M15 26.5L22.5 34L38 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className={styles.eyebrow}>THE YANTECH EXPERIENCE</p>

          <h1>Your Appointment Is Confirmed!</h1>

          <p className={styles.successMessage}>
            Thank you for choosing YanTech Salon.
            We look forward to welcoming you.
          </p>

          <div className={styles.reference}>
            <span>YOUR BOOKING REFERENCE</span>
            <strong>{booking.bookingReference}</strong>
          </div>
        </section>

        {/* Appointment Details */}
        <section className={styles.bookingCard}>
          <div className={styles.cardHeading}>
            <div>
              <span className={styles.cardEyebrow}>YOUR APPOINTMENT</span>
              <h2>Booking Summary</h2>
            </div>
            <span className={styles.status}>
              <span className={styles.statusDot} />
              Confirmed
            </span>
          </div>

          <div className={styles.detailGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>SALON LOCATION</span>
              <strong>{salonName}</strong>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>DATE</span>
              <strong>{formatDate(booking.date)}</strong>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>TIME</span>
              <strong>{booking.time ?? "Not available"}</strong>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>STYLIST</span>
              <strong>{booking.stylist?.name ?? "Any available stylist"}</strong>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.servicesSection}>
            <h3>Selected Services</h3>

            {booking.services?.map((service) => (
              <div className={styles.serviceRow} key={service.id}>
                <span>{service.name}</span>
                <strong>S${service.price.toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div className={styles.divider} />

          <div className={styles.customerSection}>
            <h3>Customer Details</h3>

            <div className={styles.customerRow}>
              <span>Name</span>
              <strong>{booking.customer?.fullName}</strong>
            </div>

            <div className={styles.customerRow}>
              <span>Email</span>
              <strong>{booking.customer?.email}</strong>
            </div>

            <div className={styles.customerRow}>
              <span>Mobile</span>
              <strong>{booking.customer?.phone}</strong>
            </div>

            {booking.customer?.notes && (
              <div className={styles.notes}>
                <span>Special Requests</span>
                <p>{booking.customer.notes}</p>
              </div>
            )}
          </div>

          <div className={styles.totalSection}>
            <span>Total Amount</span>
            <strong>
              S${(booking.totalPrice ?? 0).toFixed(2)}
            </strong>
          </div>
        </section>

        {/* What's Next */}
        <section className={styles.nextSection}>
          <h2>What's Next?</h2>

          <div className={styles.nextGrid}>
            <div className={styles.nextItem}>
              <span className={styles.nextIcon}>✉</span>
              <h3>Check Your Email</h3>
              <p>
                Keep your booking reference for future enquiries.
              </p>
            </div>

            <div className={styles.nextItem}>
              <span className={styles.nextIcon}>◷</span>
              <h3>Arrive On Time</h3>
              <p>
                Please arrive around 10 minutes before your appointment.
              </p>
            </div>

            <div className={styles.nextItem}>
              <span className={styles.nextIcon}>✦</span>
              <h3>Enjoy Your Visit</h3>
              <p>
                Our stylist looks forward to taking care of you.
              </p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.primaryButton}
            onClick={() => router.push("/")}
          >
            Back to Home
          </button>

          <button
            className={styles.secondaryButton}
            onClick={() => window.print()}
          >
            Print Appointment
          </button>
        </div>

        <p className={styles.footerMessage}>
          A little more care. A lot more confidence.
        </p>
      </div>
    </main>
  );
}
