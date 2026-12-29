export type ProcessStep = {
  number: string
  title: string
  summary: string
  client: string
  attorneys: string
  timing?: string
}

/** Homepage and /how-it-works share this four-step filing sequence. Timings are limited to claims already used on the site. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Check your name",
    summary:
      "Verify your name or brand is available across every jurisdiction that matters to you. Free, in seconds.",
    client: "Enter the name or brand and review the preliminary result. This is a starting point, not a legal clearance.",
    attorneys: "Licensed attorneys assess registrability and flag potential conflicts before an application is prepared.",
    timing: "Free, in seconds",
  },
  {
    number: "02",
    title: "Attorneys file it",
    summary: "Licensed trademark attorneys prepare and file your application — usually within 24 hours.",
    client: "Provide the details needed for the application, including the goods or services the name is used with.",
    attorneys: "Licensed trademark attorneys prepare the application, select classes, and file it.",
    timing: "Usually within 24 hours",
  },
  {
    number: "03",
    title: "We monitor",
    summary: "Track the application while we watch for conflicts and for use of your name as a brand.",
    client: "Stay informed as the application moves through examination.",
    attorneys: "The firm monitors the application, handles office actions or objections that arise, and keeps you updated.",
  },
  {
    number: "04",
    title: "Filing date secured",
    summary:
      "Registration typically takes months — about 8–12 months in the United States. Your rights date from the day we file. The mark protects your name as a brand, not your face or voice.",
    client: "Your rights date from the filing date, not from the registration certificate.",
    attorneys: "After filing, the firm continues to monitor the application through registration.",
    timing: "Typically 8–12 months in the US",
  },
]
