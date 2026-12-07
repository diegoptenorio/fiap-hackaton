import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ProvedorDoApp } from '../lib/estado';
import { variaveisCss } from '../lib/tema';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rumo',
  description: 'Rotina da família, sem punição e com acessibilidade.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" style={variaveisCss('claro')}>
      <head>
        {/* Fontes do design system; trocar por next/font na Fase 3 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Sora:wght@600;700&family=Lexend:wght@400;700&display=swap"
        />
      </head>
      <body>
        <ProvedorDoApp>{children}</ProvedorDoApp>
      </body>
    </html>
  );
}
