"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { AnimatedSection } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { useSitePreferences } from "@/components/site-preferences";
import { profile } from "@/data";

export function ContactSection() {
  const { copy } = useSitePreferences();
  const { contact, contactLinks } = copy;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio Inquiry from ${name.trim()}` : "Portfolio Inquiry",
    );
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      "",
      message.trim() || "Hi Andreas, I would like to discuss an opportunity.",
    ].filter((line): line is string => line !== null);
    const body = encodeURIComponent(bodyLines.join("\n"));
    setSubmitted(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <AnimatedSection id="contact">
      <div className="section-shell">
        <div className="premium-border grid gap-6 overflow-hidden rounded-2xl p-4 sm:gap-8 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] xl:p-10">
          <div className="min-w-0">
            <div className="mb-3 inline-flex rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              {contact.eyebrow}
            </div>
            <h2 className="text-balance text-xl font-bold leading-tight text-slate-50 sm:text-3xl lg:text-4xl">
              {contact.title}
            </h2>
            <p className="mobile-justify mt-3 text-sm leading-relaxed text-muted-copy sm:mt-4 sm:text-base">
              {contact.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                const isExternal = link.href.startsWith("http");
                const iconColor =
                  link.label === "LinkedIn"
                    ? "text-sky-400"
                    : link.label === "GitHub"
                      ? "text-violet-400"
                      : "";
                return (
                  <Button
                    key={link.label}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    variant={link.label === "Email" ? "primary" : "secondary"}
                    className="w-full px-3"
                  >
                    <Icon size={17} className={iconColor} aria-hidden="true" />
                    {link.label}
                  </Button>
                );
              })}
            </div>

            <div className="glass-card mt-6 rounded-xl p-4 sm:p-5">
              <div className="gradient-rail mb-3 h-0.5 w-16 rounded-full" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="break-all text-sm font-semibold text-slate-100">{profile.email}</p>
                  <p className="mt-1 text-sm text-muted-copy">{profile.location}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="focus-ring inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-glass-border bg-surface px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-secondary/60 hover:text-secondary"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-success" aria-hidden="true" />
                      <span>{contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>{contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-4 sm:p-6"
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="mb-2 block text-sm font-semibold text-slate-200">{contact.nameLabel}</span>
                <input
                  className="focus-ring h-12 w-full rounded-lg border border-glass-border bg-background/80 px-3.5 text-sm text-slate-50 placeholder:text-slate-500"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={contact.namePlaceholder}
                />
              </label>
              <label className="block min-w-0">
                <span className="mb-2 block text-sm font-semibold text-slate-200">{contact.emailLabel}</span>
                <input
                  className="focus-ring h-12 w-full rounded-lg border border-glass-border bg-background/80 px-3.5 text-sm text-slate-50 placeholder:text-slate-500"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={contact.emailPlaceholder}
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">{contact.messageLabel}</span>
              <textarea
                className="focus-ring min-h-36 w-full resize-y rounded-lg border border-glass-border bg-background/80 px-3.5 py-3 text-sm text-slate-50 placeholder:text-slate-500"
                name="message"
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={contact.messagePlaceholder}
              />
            </label>
            <button
              className="focus-ring mt-5 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition hover:bg-blue-500 active:scale-[0.99]"
              type="submit"
            >
              <Send size={17} aria-hidden="true" />
              {contact.send}
            </button>
            {submitted ? (
              <p role="status" className="mobile-justify mt-3 text-xs leading-relaxed text-secondary">
                {contact.sentHint}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
