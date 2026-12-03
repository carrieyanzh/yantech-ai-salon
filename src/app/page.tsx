import styles from "./page.module.css";

const services = [
  {
    name: "Cut & Style",
    category: "PRECISION & TEXTURE",
    description:
      "A face-shape and hair-texture consultation, then a cut that moves naturally.",
    price: "From S$68",
    duration: "45–60 min",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700",
  },
  {
    name: "Colour & Highlights",
    category: "LUMINOSITY & DEPTH",
    description:
      "From sun-kissed balayage to full glossy colour, with conditioning care.",
    price: "From S$180",
    duration: "90–150 min",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700",
  },
  {
    name: "Hair Care & Treatments",
    category: "RESTORATION & WELLNESS",
    description:
      "A restorative hair treatment with scalp massage to nourish dry or treated hair.",
    price: "From S$88",
    duration: "45–75 min",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=700",
  },
  {
    name: "Fringe Trim",
    category: "QUICK TOUCH-UP",
    description:
      "A quick shape refresh to keep your hairstyle looking polished.",
    price: "From S$25",
    duration: "15–20 min",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700",
  },
];

const stylists = [
  {
    initials: "SS",
    name: "Senior Stylist",
    experience: "Ava T., Ben L. and 2 more",
    description: "Best for: everyday cuts, trims and styling",
    price: "Price adjustment: S$20",
  },
  {
    initials: "MS",
    name: "Master Stylist",
    experience: "Ava T., Ben L. and 2 more",
    description: "Best for: detailed cuts, colour work and bigger changes",
    price: "Price adjustment: S$40",
  },
  {
    initials: "CD",
    name: "Creative Director",
    experience: "Ava T., Ben L. and 2 more",
    description: "Best for: signature transformations and complex restyles",
    price: "Price adjustment: S$70",
  },
  {
    initials: "L4",
    name: "Lead Stylist",
    experience: "Experienced salon professionals",
    description: "Best for: personalised styling and colour consultation",
    price: "Price adjustment: S$30",
  },
];

const reviews = [
  {
    name: "Maya",
    service: "Cut & Style",
    date: "Oct 2026",
    text: "A wonderful experience. My stylist understood exactly what I wanted and made my hair feel healthy again.",
  },
  {
    name: "Daniel",
    service: "Colour & Highlights",
    date: "Sep 2026",
    text: "The colour consultation was thoughtful and the final result was exactly what I had hoped for.",
  },
  {
    name: "Aisha",
    service: "Hair Care",
    date: "Aug 2026",
    text: "Lovely atmosphere, friendly team and excellent treatment. I will definitely come back.",
  },
];

const locations = [
  {
    name: "YanTech Orchard",
    address: "12 Orchard Lane #02-14, Singapore 238800",
    phone: "8123 4567",
    hours: "10:00 AM – 8:00 PM",
  },
  {
    name: "YanTech Tampines",
    address: "10 Tampines Hub #03-22, Singapore 529000",
    phone: "8123 4567",
    hours: "10:00 AM – 8:00 PM",
  },
  {
    name: "YanTech Jurong",
    address: "63 Jurong Gateway #01-08, Singapore 608000",
    phone: "8123 4567",
    hours: "10:00 AM – 8:00 PM",
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <a href="#" className={styles.logo}>
          YanTech Hair Salon
        </a>

        <nav className={styles.navigation}>
          <a href="#services">Services</a>
          <a href="#stylists">Stylists</a>
          <a href="#reviews">Reviews</a>
          <a href="#locations">Locations</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className={styles.headerActions}>
          <a href="#ai-consultant" className={styles.aiButton}>
            ✦ AI Hair Consultant
          </a>

          <a href="/booking" className={styles.darkButton}>
            Book an appointment
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>A CALMER KIND OF HAIR SALON</p>

          <h1>
            Look good.
            <br />
            <em>Feel great.</em> Be you.
          </h1>

          <p className={styles.heroDescription}>
            Every visit starts with a chat about you. Tell us what you love, and
            we&apos;ll take care of the rest.
          </p>

          <div className={styles.aiBooking}>
            <strong>✦ AI Booking Assistant</strong>
            <span className={styles.aiTag}>AI</span>
            <p>
              Tell us what you want in one sentence. AI finds your booking
              options for you.
            </p>
            <div className={styles.aiInput}>
              <input
                type="text"
                placeholder="e.g. Haircut and a treatment at Orchard next Saturday"
              />
              <a href="#ai-consultant" className={styles.darkButton}>
                ✦ Book with AI
              </a>
            </div>
          </div>

          <p className={styles.heroNote}>
            Not sure what to choose?
            <a href="#ai-consultant"> Ask the AI Hair Consultant</a>
          </p>

          <p className={styles.heroBenefits}>
            Free 15-minute consultation &nbsp; · &nbsp; No payment to book
          </p>
        </div>

        <div className={styles.banner}>
          <div className={styles.bannerLabel}>
            A calm space, made for your visit
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.section} id="services">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>CURATED SALON OFFERINGS</p>
            <h2>Find your style</h2>
          </div>
          <a href="#services" className={styles.textLink}>
            View all services →
          </a>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.name}>
              <div
                className={styles.serviceImage}
                style={{ backgroundImage: `url("${service.image}")` }}
              />
              <div className={styles.serviceContent}>
                <p className={styles.eyebrow}>{service.category}</p>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className={styles.serviceMeta}>
                  {service.duration} · {service.price}
                </span>
                <div className={styles.cardActions}>
                  <a href="#locations" className={styles.textLink}>
                    View details
                  </a>
                  <a
                    href={`/booking?service=${encodeURIComponent(service.name)}`}
                    className={styles.darkButton}
                  >
                    Book this service
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AI CONSULTANT */}
      <section className={styles.aiSection} id="ai-consultant">
        <div>
          <p className={styles.eyebrow}>✦ AI HAIR CONSULTANT</p>
          <h2>Not sure which service is right for you?</h2>
          <p>
            Describe your hair and what you want. We suggest where to start and
            explain why. Your stylist confirms the plan at your consultation.
          </p>
          <a href="#contact" className={styles.lightButton}>
            Ask the AI Hair Consultant
          </a>
        </div>

        <div className={styles.chatPreview}>
          <div className={styles.customerMessage}>
            My ends feel dry after bleaching, and I&apos;d like a fresh,
            easy-care shape.
          </div>
          <div className={styles.aiMessage}>
            <span className={styles.eyebrow}>SUGGESTED TO DISCUSS</span>
            <p>
              Why: dryness after lightening usually calls for a treatment, and a
              fresh cut removes the most damaged ends.
            </p>
            <a href="#booking" className={styles.darkButton}>
              Book both: Hair Care & Treatments + Cut & Style
            </a>
          </div>
        </div>
      </section>

      {/* STYLISTS */}
      <section className={styles.section} id="stylists">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>YOUR STYLIST</p>
            <h2>Choose the level of care that fits</h2>
          </div>
        </div>

        <div className={styles.stylistGrid}>
          {stylists.map((stylist) => (
            <article className={styles.stylistCard} key={stylist.name}>
              <div className={styles.initials}>{stylist.initials}</div>
              <h3>{stylist.name}</h3>
              <p>{stylist.experience}</p>
              <p>{stylist.description}</p>
              <div className={styles.stylistPrice}>{stylist.price}</div>
            </article>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className={styles.section} id="reviews">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>CUSTOMER REVIEWS</p>
            <h2>What our customers say</h2>
          </div>
          <a href="#contact" className={styles.textLink}>
            See all reviews →
          </a>
        </div>

        <div className={styles.reviewGrid}>
          <div className={styles.ratingCard}>
            <strong>4.8</strong>
            <span>out of 5</span>
            <div className={styles.stars}>★★★★★</div>
            <p>Based on 126 verified reviews</p>
            <div className={styles.ratingLine}>
              5 ★ <span>82%</span>
            </div>
            <div className={styles.ratingLine}>
              4 ★ <span>14%</span>
            </div>
            <div className={styles.ratingLine}>
              3 ★ <span>3%</span>
            </div>
            <a href="#contact" className={styles.outlineButton}>
              Share your feedback
            </a>
          </div>

          {reviews.map((review) => (
            <article className={styles.reviewCard} key={review.name}>
              <div className={styles.stars}>★★★★★</div>
              <p>&ldquo;{review.text}&rdquo;</p>
              <div className={styles.reviewAuthor}>
                <strong>{review.name}</strong>
                <span>{review.service}</span>
                <small>{review.date}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LOCATIONS */}
      <section className={styles.locationSection} id="locations">
        <div className={styles.locationHeading}>
          <p className={styles.eyebrow}>VISIT US</p>
          <h2>Find a salon near you</h2>
          <p>
            Pick your nearest salon to see its hours and book a visit. Your
            first visit includes a free 15-minute consultation.
          </p>
        </div>
        <div className={styles.locationLayout}>
          <div className={styles.locationList}>
            <input
              className={styles.searchInput}
              placeholder="⌕  Search by area or postcode"
            />

            <div className={styles.pills}>
              <button className={styles.activePill}>All areas</button>
              <button>Orchard</button>
              <button>Tampines</button>
            </div>

            <p className={styles.dayLabel}>3 salons · nearest first</p>

            {locations.map((location, index) => (
              <article className={styles.locationCard} key={location.name}>
                <div className={styles.locationNumber}>{index + 1}</div>
                <div>
                  <h3>{location.name}</h3>
                  <p>{location.address}</p>
                  <p>
                    {location.phone} · Daily {location.hours}
                  </p>
                  <div className={styles.locationActions}>
                    <a
                      href="/booking?salon=orchard"
                      className={styles.darkButton}
                    >
                      Book here
                    </a>

                    <a href="#contact" className={styles.outlineButton}>
                      Get directions
                    </a>
                    <a
                      href={`https://wa.me/65${location.phone.replace(/\s/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.outlineButton}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.mapPlaceholder}>
            <span className={`${styles.mapPin} ${styles.pinOne}`}>1</span>
            <span className={`${styles.mapPin} ${styles.pinTwo}`}>2</span>
            <span className={`${styles.mapPin} ${styles.pinThree}`}>3</span>
            <span className={styles.mapCaption}>
              Map preview · Select a salon
            </span>
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className={styles.enquirySection} id="contact">
        <h2>Send an enquiry</h2>
        <p>
          Questions about colour, bridal appointments or special hair care? We
          usually reply within one business day.
        </p>

        <form className={styles.enquiryForm}>
          <label>
            Which salon?
            <select defaultValue="YanTech Orchard">
              {locations.map((location) => (
                <option key={location.name}>{location.name}</option>
              ))}
            </select>
          </label>
          <label>
            Your name
            <input placeholder="e.g. Maya Lim" required />
          </label>
          <label>
            Email or WhatsApp
            <input placeholder="maya@example.com" required />
          </label>
          <label className={styles.fullWidth}>
            Your message
            <textarea
              placeholder="Tell us what you are looking for..."
              rows={4}
              required
            />
          </label>
          <div className={styles.formActions}>
            <button type="submit" className={styles.darkButton}>
              Send message
            </button>
            <a href="#ai-consultant" className={styles.outlineButton}>
              Chat with AI Consultant
            </a>
          </div>
        </form>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <h3>YanTech Hair Salon</h3>
            <p>
              A contemporary salon sanctuary dedicated to mindful hairdressing
              and restorative haircare.
            </p>
          </div>

          <div>
            <strong>EXPLORE</strong>
            <a href="#services">Services</a>
            <a href="#stylists">Stylists</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>

          <div>
            <strong>OUR SALONS</strong>
            {locations.map((location) => (
              <a href="#contact" key={location.name}>
                {location.name}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© 2026 YanTech Hair Salon. All rights reserved.</span>
          <span>Privacy & disclaimer · Appointment terms</span>
        </div>
      </footer>
    </main>
  );
}
