// EDIT THIS FILE to change contact details, prices, services and questions.
export const contact = {
  whatsapp: "", // country code + number, digits only. Example format: 91XXXXXXXXXX
  instagram: "dubexa.digital",
  email: "dubexadigital@gmail.com",
};

export const services = [
  { id: "website", name: "Websites", need: "A website", text: "A clear, phone-friendly site that explains what you do and makes it easy to contact you.",
    items: ["Up to 10 pages", "WhatsApp and call buttons", "Contact form", "2 rounds of changes"],
    note: "Domain and hosting are extra. Ready in about 10 days.", price: "₹4,999", unit: "Launch price", later: "Then ₹9,999" },
  { id: "social", name: "Social media", need: "Social media management", text: "Planned posts that show people what you do and give them a reason to choose you.",
    items: ["20 posts a month", "Reels, carousels and posts", "Captions and scheduling", "Monthly report"],
    note: "Ad budget is extra.", price: "₹4,999", unit: "A month, launch price", later: "Then ₹7,999 a month" },
  { id: "automation", name: "Automation", need: "Automation", text: "Customers get an answer straight away, and you get their details in one place.",
    items: ["WhatsApp greeting and away message", "Quick replies", "Booking or enquiry form linked to a sheet", "1 month of support"],
    note: "Full chatbots and tool fees are quoted separately. Ready in about 5 days.", price: "₹2,999", unit: "Launch price", later: "Then ₹4,999" },
];
export const needs = [...services.map((s) => s.need), "More than one service", "Not sure yet"];

export const samples = [
  { id: "cafe", tab: "Cafe", name: "Sample Cafe", url: "your-cafe.example", title: "Slow mornings, strong coffee.", text: "Fresh coffee and breakfast, 8 AM to 9 PM.", cta: "See the menu",
    list: [["Filter coffee", "₹80"], ["Masala omelette", "₹140"], ["Banana cake", "₹110"]], bg: "#fff4e3", ink: "#3b1f0e", accent: "#c4491d", on: "#ffffff" },
  { id: "bakery", tab: "Bakery", name: "Sample Bakery", url: "your-bakery.example", title: "Cakes worth the candles.", text: "Baked fresh every morning, made to order.", cta: "Order a cake",
    list: [["Chocolate cake", "₹450"], ["Cupcake", "₹60"], ["Butter cookies", "₹180"]], bg: "#fde7ea", ink: "#47131f", accent: "#b3233f", on: "#ffffff" },
  { id: "classes", tab: "Coaching", name: "Sample Classes", url: "your-classes.example", title: "Maths that finally makes sense.", text: "Small batches for classes 8 to 12.", cta: "Book a free class",
    list: [["Class 8 to 10", "4 PM"], ["Class 11 and 12", "6 PM"], ["Doubt session", "Sunday"]], bg: "#e6eefc", ink: "#0f2350", accent: "#1f4fc9", on: "#ffffff" },
];

export const steps = [
  ["Free call", "15 minutes to understand your business and what you need."],
  ["Written proposal", "The work, price and timeline, all in one message."],
  ["50% to start", "We begin once you approve the plan and pay the advance."],
  ["Weekly updates", "You see the progress. Nothing goes live without your approval."],
  ["Launch", "Final payment, handover, and we stay reachable for questions."],
];

export const questions = [
  ["Who owns the website and domain?", "You do. We recommend registering the domain in your own name from day one."],
  ["Do you guarantee more sales?", "No, and be careful with anyone who does. We commit to clear work, agreed dates and honest reports."],
  ["Will I have to share my passwords?", "No. Wherever the platform allows it, you give us access through an invite, and you can remove it at any time."],
  ["What do you need from me?", "Your logo if you have one, a few real photos, your services and prices, and one person who can approve the work."],
  ["What happens to the details I enter here?", "This website doesn't store them. The form only prepares a message, which you then send to us yourself."],
];
