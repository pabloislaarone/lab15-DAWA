import '@fontsource-variable/archivo/wdth.css';
import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Todas las páginas dependen de la cookie de sesión
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Voltio · Electrodomésticos',
  description: 'Electrodomésticos para la casa con precios en soles',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-ground text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
