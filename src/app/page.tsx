"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import DoctorsSection from "../components/DoctorsSection";
export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main id="home">
      <Navbar />
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <DoctorsSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <section id="how-it-works" className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-950">How It Works</h2>

          <p className="mt-4 text-gray-600">
            Finding and booking the right doctor is simple.
          </p>
        </div>
      </section>
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-950">About Us</h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Lordskid Find a Doctor helps people discover qualified healthcare
            professionals and book appointments easily. Our goal is to make
            finding the right medical care simpler and more accessible.
          </p>
        </div>
      </section>
      <section id="contact" className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-950">Contact Us</h2>

          <p className="mt-4 text-gray-600">
            Have questions or need assistance? We&apos;d love to hear from you.
          </p>

          <a
            href="mailto:info@lordskid.com"
            className="inline-block mt-6 bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition"
          >
            Send Us an Email
          </a>
        </div>
      </section>
    </main>
  );
}
