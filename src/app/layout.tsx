import './globals.css'; // <--- ESSA É A LINHA MÁGICA QUE FALTAVA
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Calculadora de Preços',
  description: 'Simulador de Varejo e Distribuição',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
