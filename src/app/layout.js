import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'Huellitas Digitales',
  description: 'Refugio de perritos con adopciones en línea.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

