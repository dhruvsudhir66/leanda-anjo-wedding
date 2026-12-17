"use client";

import Image from "next/image";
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
      className="relative isolate overflow-hidden bg-[#F1EBDD] px-5 py-24 text-[#263629] sm:px-8 sm:py-32 lg:py-36"
    >
      {/* Soft champagne atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[480px] w-[480px] rounded-full bg-[#B7A47E]/[0.10] blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#A49A6C]/[0.07] blur-[110px]"
      />

      {/* Same decorative overlay used in the olive sections */}
      <Image
        src="/images/events-wave-right.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="35vw"
        className="pointer-events-none -z-10 object-contain object-right-top opacity-[0.09]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#A18D68]/60" />

            <p className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#68775F]">
              A note from us
            </p>

            <span className="h-px w-10 bg-[#A18D68]/60" />
          </div>

          <h2 className="font-editorial text-[clamp(2.8rem,9vw,5.2rem)] font-light leading-[1.02] tracking-[-0.045em] text-[#263629]">
            Will you join us?
          </h2>

          <p className="mt-5 font-script text-3xl text-[#8B795B] sm:text-4xl">
            We would love to celebrate with you.
          </p>

          <p className="mx-auto mt-5 max-w-md text-[11px] font-light leading-7 tracking-wide text-[#687465] sm:text-xs">
            Your presence would make our celebration even more meaningful.
            Kindly let us know if you can join us.
          </p>
        </header>

        {/* RSVP form */}
        <div className="mx-auto max-w-2xl border border-[#A18D68]/30 bg-[#F7F4EA]/75 px-6 py-9 shadow-[0_12px_45px_rgba(38,54,41,0.045)] sm:px-12 sm:py-12 lg:px-16">
          {/* Subtle inner detail */}
          <div className="mb-9 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#A18D68]/45" />

            <span className="font-script text-2xl text-[#8B795B]">
              Kindly respond
            </span>

            <span className="h-px w-8 bg-[#A18D68]/45" />
          </div>

          {submitted ? (
            <div
              className="py-12 text-center sm:py-16"
              role="status"
              aria-live="polite"
            >
              <span className="font-script text-5xl text-[#586B50] sm:text-6xl">
                Thank you!
              </span>

              <p className="mt-5 font-editorial text-xl text-[#455447] sm:text-2xl">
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
                  className="mt-3 w-full border-0 border-b border-[#A18D68]/45 bg-transparent px-0 py-4 font-editorial text-lg text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/70 focus:border-[#586B50] focus:ring-0 sm:text-xl"
                />
              </div>

              {/* Attendance */}
              <fieldset className="mt-10">
                <legend className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#455447]">
                  Will you attend?
                </legend>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
                  <label
                    className={`flex min-h-14 cursor-pointer items-center justify-center border px-3 py-4 text-center transition-all duration-300 ${
                      attendance === "yes"
                        ? "border-[#455B43] bg-[#455B43] text-[#F1EBDD]"
                        : "border-[#A18D68]/45 bg-transparent text-[#455447] hover:border-[#586B50] hover:bg-[#586B50]/[0.05]"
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

                    <span className="text-[9px] font-medium uppercase tracking-[0.15em] sm:text-[10px]">
                      Joyfully, yes
                    </span>
                  </label>

                  <label
                    className={`flex min-h-14 cursor-pointer items-center justify-center border px-3 py-4 text-center transition-all duration-300 ${
                      attendance === "no"
                        ? "border-[#455B43] bg-[#455B43] text-[#F1EBDD]"
                        : "border-[#A18D68]/45 bg-transparent text-[#455447] hover:border-[#586B50] hover:bg-[#586B50]/[0.05]"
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

                    <span className="text-[9px] font-medium uppercase tracking-[0.15em] sm:text-[10px]">
                      Regretfully, no
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Optional message */}
              <div className="mt-10">
                <label
                  htmlFor="guest-message"
                  className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#455447]"
                >
                  A little message

                  <span className="ml-2 font-normal tracking-normal text-[#8C7958]">
                    Optional
                  </span>
                </label>

                <textarea
                  id="guest-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Leave us a little message..."
                  className="mt-4 w-full resize-y border border-[#A18D68]/35 bg-[#F1EBDD]/70 p-4 font-editorial text-base text-[#263629] outline-none transition-colors placeholder:text-[#92917D]/70 focus:border-[#586B50] focus:bg-[#F1EBDD] focus:ring-0 sm:p-5 sm:text-lg"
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
                className="mt-8 flex min-h-14 w-full items-center justify-center border border-[#455B43] bg-[#455B43] px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#F1EBDD] transition-all duration-300 hover:border-[#263629] hover:bg-[#263629] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Sending your response..."
                  : "Send your response"}
              </button>

              <p className="mt-6 text-center text-[9px] uppercase tracking-[0.18em] text-[#8C7958]">
                With love, {wedding.couple.displayNames}
              </p>
            </form>
          )}
        </div>

        {/* Closing message */}
        <div className="mt-14 text-center sm:mt-16">
          <div className="mx-auto mb-6 h-px w-12 bg-[#A18D68]/50" />

          <p className="font-script text-3xl text-[#8B795B] sm:text-4xl">
            We look forward to seeing you.
          </p>

          <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#68775F]">
            {wedding.couple.displayNames}
          </p>
        </div>
      </div>
    </section>
  );
}