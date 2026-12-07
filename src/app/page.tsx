import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getProfilePhotoUrl, readCertificates } from "@/lib/storage";

async function HeroWithPhoto() {
  await connection();
  const photoUrl = await getProfilePhotoUrl();
  return <Hero initialPhotoUrl={photoUrl} />;
}

async function CertificatesSection() {
  await connection();
  const certificates = await readCertificates();
  return <Certificates initialCertificates={certificates} />;
}

function CertificatesFallback() {
  return (
    <section
      id="sertifikat"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="h-8 w-48 animate-pulse rounded-full bg-slate-100" />
      <div className="mt-4 h-10 w-80 animate-pulse rounded-xl bg-slate-100" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-slate-50"
          />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<Hero />}>
          <HeroWithPhoto />
        </Suspense>
        <About />
        <Skills />
        <Projects />
        <Suspense fallback={<CertificatesFallback />}>
          <CertificatesSection />
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
