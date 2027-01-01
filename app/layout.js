import "./globals.css";

// The title is shown in the browser tab.
export const metadata = {
  title: "Gym Lead Follow-Up Tracker",
  description: "Save and follow up with people who asked about joining the gym.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
