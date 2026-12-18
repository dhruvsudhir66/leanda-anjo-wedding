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
      className="relative isolate overflow-hidden bg-[#F1EBDD] px-5 py-24 text-[#263629] sm:px-8 sm:py-32"
    >
      {/* Soft champagne atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[440px] w-[440px] rounded-full bg-[#B7A47E]/[0.09] blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[380px] w-[380px] rounded-full bg-[#A49A6C]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-3xl">
        {/* Heading */}
        <header className="mb-14 text-center sm:mb-16">
          <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#68775F]">
            Kindly respond
          </p>

          <h2 className="mt-5 font-editorial text-[clamp(2.8rem,8vw,4.8rem)] font-light leading-[1.05] tracking-[-0.04em] text-[#263629]">
            Will you join us?
          </h2>

          <p className="mt-5 font-script text-3xl text-[#8B795B] sm:text-4xl">
            We would love to celebrate with you.
          </p>
        </header>

        {/* RSVP form */}
        <div className="mx-auto max-w-xl">
          {submitted ? (
            <div
              className="py-16 text-center"
              role="status"
              aria-live="polite"
            >
              <p className="font-script text-5xl text-[#586B50] sm:text-6xl">
                Thank you!
              </p>

              <p className="mt-5 font-editorial text-xl text-[#455447]">
                Thank you for letting us know.
              </p>

              <p className="mt-5 text-[9px] uppercase tracking-[0.25em] text-[#8C7958]">
                {wedding.couple.displayNames}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Guest name */}
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-[9px] font-medium uppercase tracking-[0.22em] text-[#68775F]"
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
                  className="mt-3 w-full border-0 border-b border-[#A18D68]/45 bg-transparent px-0 py-4 font-editorial text-lg text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/65 focus:border-[#586B50] focus:ring-0 sm:text-xl"
                />
              </div>

              {/* Attendance */}
              <fieldset className="mt-10">
                <legend className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#68775F]">
                  Will you attend?
                </legend>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <label
                    className={`flex min-h-12 cursor-pointer items-center justify-center border px-3 py-3 text-center transition-colors duration-300 ${
                      attendance === "yes"
                        ? "border-[#586B50] bg-[#455B43] text-[#F1EBDD]"
                        : "border-[#A18D68]/35 text-[#455447] hover:border-[#586B50]/70"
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

                    <span className="text-[9px] font-medium uppercase tracking-[0.15em]">
                      Joyfully, yes
                    </span>
                  </label>

                  <label
                    className={`flex min-h-12 cursor-pointer items-center justify-center border px-3 py-3 text-center transition-colors duration-300 ${
                      attendance === "no"
                        ? "border-[#586B50] bg-[#455B43] text-[#F1EBDD]"
                        : "border-[#A18D68]/35 text-[#455447] hover:border-[#586B50]/70"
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

                    <span className="text-[9px] font-medium uppercase tracking-[0.15em]">
                      Regretfully, no
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Optional message */}
              <div className="mt-10">
                <label
                  htmlFor="guest-message"
                  className="block text-[9px] font-medium uppercase tracking-[0.22em] text-[#68775F]"
                >
                  A little message
                  <span className="ml-2 font-normal normal-case tracking-normal text-[#8C7958]">
                    Optional
                  </span>
                </label>

                <textarea
                  id="guest-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Leave us a little message..."
                  className="mt-4 w-full resize-y border border-[#A18D68]/30 bg-[#F7F4EA]/55 p-4 font-editorial text-base text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/65 focus:border-[#586B50] focus:ring-0 sm:text-lg"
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
                className="mt-8 flex min-h-13 w-full items-center justify-center border border-[#455B43] bg-[#455B43] px-6 py-4 text-[9px] font-medium uppercase tracking-[0.24em] text-[#F1EBDD] transition-colors duration-300 hover:border-[#263629] hover:bg-[#263629] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Sending your response..."
                  : "Send RSVP"}
              </button>

              <p className="mt-6 text-center font-script text-2xl text-[#8B795B]">
                With love, {wedding.couple.displayNames}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}