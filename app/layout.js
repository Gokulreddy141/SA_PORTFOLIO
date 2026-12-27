import './globals.css';

export const metadata = {
  title: 'Gokul Reddy | IT Support portfolio',
  description: 'Portfolio of Gokul Reddy, IT Support and Service Desk Analyst in Sheffield, UK.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
