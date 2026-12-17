
"use client";

import { useState, type FormEvent } from "react";
import { wedding } from "@/config/wedding";

const SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";

type Attendance = "yes" | "no";

export function FinalInvitation() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance | "">("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !attendance) {
      setError("Please enter your name and select your attendance.");
      return;
    }

    if (SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
      setError("Please configure the RSVP submission URL first.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const formData = new URLSearchParams({
        name: name.trim(),
        attendance,
        message: message.trim(),
      });

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      setSubmitted(true);
      setName("");
      setAttendance("");
      setMessage("");
    } catch {
      setError("We couldn't submit your response. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className="relative isolate overflow-hidden bg-[#F1EBDD] px-5 py-12 text-[#263629] sm:px-8 sm:py-16"
    >
      {/* Subtle background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[480px] w-[480px] rounded-full bg-[#B7A47E]/[0.08] blur-[110px]"
      />

      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <div className="border-b border-[#A18D68]/30 pb-7 sm:pb-9">
          <div className="mb-5 flex items-center gap-4">
            <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#586B50]">
              RSVP
            </span>
            <span className="h-px w-9 bg-[#A18D68]/60" />
          </div>

          <h2 className="font-editorial text-[clamp(2.7rem,9vw,4.4rem)] font-light leading-[1.02] tracking-[-0.035em] text-[#263629] sm:text-6xl">
            Will you join us?
          </h2>

          <p className="mt-3 font-editorial text-xl text-[#68775F] sm:text-2xl">
            We would love to celebrate with you.
          </p>
        </div>

        {/* Form / Confirmation */}
        {submitted ? (
          <div
            className="py-14 text-center sm:py-16"
            role="status"
            aria-live="polite"
          >
            <span className="font-script text-5xl text-[#586B50] sm:text-6xl">
              Thank you!
            </span>

            <p className="mt-4 font-editorial text-xl text-[#455447]">
              Thank you for letting us know.
            </p>

            <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-[#8C7958]">
              {wedding.couple.displayNames}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-8 sm:pt-10">

            {/* Guest name */}
            <div>
              <label
                htmlFor="guest-name"
                className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#455447]"
              >
                Your name
              </label>

              <input
                id="guest-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="mt-3 w-full border-0 border-b border-[#A18D68]/40 bg-transparent px-0 py-4 font-editorial text-lg text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/70 focus:border-[#586B50] focus:ring-0 sm:text-xl"
              />
            </div>

            {/* Attendance */}
            <fieldset className="mt-9">
              <legend className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#455447]">
                Will you attend?
              </legend>

              <div className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-5">
                <label
                  className={`flex min-h-12 min-w-0 cursor-pointer items-center justify-center border px-5 py-3 text-center transition-all duration-300 ${
                    attendance === "yes"
                      ? "border-[#455B43] bg-[#455B43] text-[#F1EBDD]"
                      : "border-[#A18D68]/50 bg-transparent text-[#455447] hover:border-[#586B50] hover:bg-[#586B50]/[0.06]"
                  }`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    checked={attendance === "yes"}
                    onChange={() => setAttendance("yes")}
                    className="sr-only"
                  />
                  <span className="text-[9px] font-medium uppercase tracking-[0.16em]">
                    Joyfully, yes
                  </span>
                </label>

                <label
                  className={`flex min-h-12 min-w-0 cursor-pointer items-center justify-center border px-5 py-3 text-center transition-all duration-300 ${
                    attendance === "no"
                      ? "border-[#455B43] bg-[#455B43] text-[#F1EBDD]"
                      : "border-[#A18D68]/50 bg-transparent text-[#455447] hover:border-[#586B50] hover:bg-[#586B50]/[0.06]"
                  }`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    checked={attendance === "no"}
                    onChange={() => setAttendance("no")}
                    className="sr-only"
                  />
                  <span className="text-[9px] font-medium uppercase tracking-[0.16em]">
                    Regretfully, no
                  </span>
                </label>
              </div>
            </fieldset>

            {/* Optional message */}
            <div className="mt-9">
              <label
                htmlFor="guest-message"
                className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#455447]"
              >
                Message
                <span className="ml-2 font-normal tracking-normal text-[#8C7958]">
                  (Optional)
                </span>
              </label>

              <textarea
                id="guest-message"
                name="message"
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Leave a little message..."
                className="mt-4 w-full resize-y border border-[#A18D68]/35 bg-[#F7F4EA]/70 p-4 font-editorial text-lg text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/70 focus:border-[#586B50] focus:bg-[#F7F4EA] focus:ring-0 sm:p-5"
              />
            </div>

            {/* Error */}
            {error && (
              <p
                className="mt-5 text-center text-sm text-[#A34F43]"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 flex min-h-12 w-full items-center justify-center border border-[#455B43] bg-[#455B43] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F1EBDD] transition-all duration-300 hover:border-[#263629] hover:bg-[#263629] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending your response..." : "Send RSVP"}
            </button>

            <p className="mt-6 text-center text-[9px] uppercase tracking-[0.2em] text-[#8C7958]">
              Thank you for letting us know!
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
