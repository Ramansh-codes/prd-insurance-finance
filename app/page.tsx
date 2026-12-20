"use client";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calculator, Sunrise } from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/landing/contact-form";
import { FAQSection } from "@/components/landing/faq-section";
import { services } from "@/components/landing/services-section";
import { Premium } from "@/components/premium";

export default function Home() {
  const [service, choose] = useState("General Consultation");
  return (
    <div id="home">
      <header className="wrap">
        <a className="brand" href="#home">
          <Sunrise size={40} /> PRD{" "}
          <small>
            Insurance
            <br />& Finance
          </small>
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#calculator">Premium calculator</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="cta" href="#contact">
          Talk to an advisor <ArrowUpRight />
        </a>
      </header>
      <main>
        <section className="hero wrap">
          <div>
            <b>Insurance & financial planning</b>
            <h1>
              Protect today.
              <br />
              <em>Plan ahead.</em>
            </h1>
            <p>
              From your family’s health cover to your retirement income, we help
              you compare options and choose what fits your budget.
            </p>
            <div className="actions">
              <a className="cta" href="#services">
                Explore services <ArrowRight />
              </a>
              <a href="#calculator">
                <Calculator size={19} />
                Estimate premium
              </a>
            </div>
          </div>
          <Image
            src="/home.png"
            alt="A family walking home through the palms"
            width={1402}
            height={1122}
            priority
            sizes="(max-width: 800px) 92vw, 50vw"
          />
        </section>
        <section id="services" className="wrap blockspace">
          <b>Our services</b>
          <h2>What can we help with?</h2>
          <div className="products">
            {services.map(({ title, description, icon: Icon }) => (
              <a key={title} href="#contact" onClick={() => choose(title)}>
                <Icon size={32} />
                <ArrowUpRight className="float-right" />
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </section>
        <Premium onSelect={() => choose("Health Insurance")} />
        <FAQSection />
        <section id="contact" className="wrap split blockspace">
          <div>
            <b>Get in touch</b>
            <h2>Talk to an advisor</h2>
            <p>
              Comparing policies, reviewing your investments or filing a claim?
              Leave your email or phone number and we’ll get in touch.
            </p>
          </div>
          <ContactForm service={service} choose={choose} />
        </section>
      </main>
      <footer className="wrap">
        © PRD Insurance & Finance <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
