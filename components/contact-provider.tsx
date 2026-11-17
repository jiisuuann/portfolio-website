"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/content/profile";
import { ArrowIcon, MailIcon } from "./icons";

type ContactState = "idle" | "copied" | "manual";
const ContactContext = createContext<{
  status: ContactState;
  setStatus: (value: ContactState) => void;
}>({ status: "idle", setStatus: () => {} });

export function ContactProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ContactState>("idle");
  return (
    <ContactContext.Provider value={{ status, setStatus }}>
      {children}
    </ContactContext.Provider>
  );
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = profile.email;
    input.setAttribute("readonly", "");
    input.style.cssText = "position:fixed;left:-9999px;top:0";
    document.body.appendChild(input);
    const focused = document.activeElement as HTMLElement | null;
    input.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      /* Offer selectable text on About. */
    }
    input.remove();
    focused?.focus();
    return copied;
  }
}

export function EmailButton({
  variant = "header",
}: {
  variant?: "header" | "contact";
}) {
  const { status, setStatus } = useContext(ContactContext);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function handleClick() {
    setBusy(true);
    const copied = await copyEmail();
    setStatus(copied ? "copied" : "manual");
    setBusy(false);
    if (variant === "header") router.push("/about#contact");
  }
  return (
    <button
      type="button"
      className={variant === "header" ? "email-button" : "contact-copy"}
      onClick={handleClick}
      disabled={busy}
      aria-label={
        variant === "header"
          ? "Copy email address and go to About"
          : "Copy email address"
      }
    >
      {variant === "header" ? (
        <>
          <MailIcon className="size-4" />
          <span>Email me</span>
          <ArrowIcon className="size-3" />
        </>
      ) : (
        <>
          <span>{status === "copied" ? "Copied" : "Copy email"}</span>
          <ArrowIcon className="size-4" />
        </>
      )}
    </button>
  );
}

export function ContactStatus() {
  const { status } = useContext(ContactContext);
  return (
    <p className="contact-status" role="status" aria-live="polite">
      {status === "copied"
        ? "Email copied to clipboard."
        : status === "manual"
          ? "Select the email address above to copy it."
          : "Get in touch by email."}
    </p>
  );
}
