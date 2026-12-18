import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export const NotFoundPage: React.FC = () => (
  <section className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F8F3E9] px-4 pt-24 text-center">
    <SEOHead
      title="Page Not Found — KONG POSH"
      description="Return to KONG POSH — The Saffron House of Kashmir."
    />
    <p className="text-[11px] uppercase tracking-[0.3em] text-[#A97E24]">404</p>
    <h1 className="mt-3 font-[var(--font-serif)] text-4xl text-[#29251F] sm:text-5xl">
      This page could not be found.
    </h1>
    <p className="mt-3 max-w-md text-sm text-[#544D44]">
      Return to the Saffron House of Kashmir to explore our Pampore harvest, vessels, and luxury
      gift collection.
    </p>
    <Link
      to="/"
      className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#581D2B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F3E9]"
    >
      <ArrowLeft className="h-4 w-4 text-[#DFB963]" />
      Back to Home
    </Link>
  </section>
);
