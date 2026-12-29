"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { MessageCircle, Moon, Sun, X } from "lucide-react";
import manoLogoBlack from "../../../Assets/Mano Logo.png";
import manoLogoWhite from "../../../Assets/Mano Logo(White).png";

const contactEmail = "manomano1831@gmail.com";
const themeChangeEvent = "mano-theme-change";

function subscribeToTheme(callback: () => void) {
  window.addEventListener(themeChangeEvent, callback);
  return () => window.removeEventListener(themeChangeEvent, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

function notifyThemeChange() {
  window.dispatchEvent(new Event(themeChangeEvent));
}

const localTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function Nav() {
  const [indiaTime, setIndiaTime] = useState("--:--");
  const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const manoLogo = isDarkMode ? manoLogoWhite : manoLogoBlack;

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("mano-theme");
    const shouldUseDarkMode = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", shouldUseDarkMode);
    notifyThemeChange();

    const updateTime = () => {
      const currentTime = localTimeFormatter.format(new Date());
      setIndiaTime((previousTime) =>
        previousTime === currentTime ? previousTime : currentTime,
      );
    };

    updateTime();
    const intervalId = window.setInterval(updateTime, 1_000);
    window.addEventListener("focus", updateTime);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", updateTime);
    };
  }, []);

  const sendMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    setSubmitStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "f11524b4-2dea-4152-aed0-6f127c09524b",
          subject: `Portfolio enquiry from ${name}`,
          from_name: "Mano Portfolio",
          replyto: email,
          name,
          email,
          message,
          botcheck: "",
        }),
      });
      const result = await response.json();
      if (
        !response.ok ||
        (result.success !== true &&
          result.success !== "true" &&
          result.success !== "Confirmation email sent")
      ) {
        throw new Error("Enquiry could not be submitted.");
      }
      form.reset();
      setSubmitStatus("success");
    } catch (error) {
      console.error("Enquiry submission failed:", error);
      setSubmitStatus("error");
    }
  };

  const toggleTheme = () => {
    const nextIsDarkMode = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDarkMode);
    window.localStorage.setItem("mano-theme", nextIsDarkMode ? "dark" : "light");
    notifyThemeChange();
  };

  return (
    <>
      <nav className="sticky top-4 z-50 mx-auto mt-4 flex w-[min(92%,760px)] items-center justify-between rounded-full border border-line bg-card/90 px-3 py-2 backdrop-blur">
        <Link href="/" aria-label="Mano Creative Hub home" className="h-10 w-28 overflow-hidden rounded-full">
          <Image
            src={manoLogo}
            alt="Mano Creative Hub"
            className="h-full w-full object-cover object-center"
          />
        </Link>
        <ul className="hidden gap-6 font-mono text-xs sm:flex">
          <li><Link href="/#work">Work</Link></li>
          <li><Link href="/#about">About</Link></li>
          <li><Link href="/#experience">Experience</Link></li>
        </ul>
        <div className="flex items-center gap-3">
          <span className="label text-[10px] sm:text-xs" aria-label={`India Standard Time: ${indiaTime}`}>
            IST {indiaTime}
          </span>
          <button
            type="button"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDarkMode}
            onClick={toggleTheme}
            className="text-muted transition-colors hover:text-ink"
          >
            {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            type="button"
            aria-expanded={isMessageOpen}
            aria-controls="say-hi-dialog"
            onClick={() => setIsMessageOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs text-white"
          >
            <MessageCircle size={12} /> Say hi
          </button>
        </div>
      </nav>
      {isMessageOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsMessageOpen(false);
          }}
        >
          <section
            id="say-hi-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="say-hi-title"
            className="w-full max-w-md rounded-3xl border border-line bg-card p-6 shadow-xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="say-hi-title" className="font-display text-3xl">Hello,  </h2>
                <p className="mt-1 text-sm text-muted">
                  Write a message and it will be sent directly to {contactEmail}.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close message form"
                onClick={() => setIsMessageOpen(false)}
                className="rounded-full p-2 text-muted hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={sendMessage} className="space-y-4">
              <label className="block text-sm">
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
                />
              </label>
              <label className="block text-sm">
                Your email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
                />
              </label>
              <label className="block text-sm">
                Message
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="mt-1.5 w-full resize-y rounded-xl border border-line bg-white px-3 py-2.5 text-sm"
                />
              </label>
              <button
                type="submit"
                disabled={submitStatus === "sending"}
                className="w-full rounded-full bg-accent px-4 py-3 text-sm text-white transition-colors hover:bg-ink"
              >
                {submitStatus === "sending" ? "Sending..." : "Send enquiry"}
              </button>
              <div aria-live="polite" className="text-center text-xs">
                {submitStatus === "success" && (
                  <p className="text-accent">
                    Enquiry sent successfully.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-600">
                    Could not send the enquiry. Please try again.
                  </p>
                )}
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
