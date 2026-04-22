import './globals.css';
export const metadata = { title: 'Villbek Operatív', description: 'Villbek app' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
