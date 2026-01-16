module.exports = {
  name: "Demo Law Firm",
  slogan: "Legal Services Demo Site",
  description: "A demo legal services website built with Next.js.",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
  drupalBaseUrl: process.env.NEXT_PUBLIC_DRUPAL_BASE_URL,
  googleRecaptchaSiteKey: process.env.GOOGLE_RECAPTCHA_SITE_KEY,
  contact: {
    phone: "+1-555-555-5555",
    email: "contact@example.com",
  },
  address: {
    street: "123 Main Street",
    suite: "Suite 100",
    city: "Anytown",
    state: "CA",
    zip: "90210",
    country: "US"
  },
  practiceAreas: [
    "Administrative Law",
    "Business Law",
    "Education Law",
    "Litigation"
  ]
}