
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";

export default function ContactForm() {
  const form = useRef(null);
  const submittingRef = useRef(false);
  const captchaRef = useRef(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);

  /* =========================================
     SEND EMAIL USING EMAILJS
  ========================================= */

  const sendEmail = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    const token = captchaRef.current?.getValue();

    // Verify CAPTCHA before submitting
    if (!token) {
      setStatus("captcha");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus("");

    try {
      const formData = new FormData(form.current);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.get("from_name"),
          user_email: formData.get("user_email"),
          message: formData.get("message"),
          "g-recaptcha-response": token,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");

      // Clear form after successful submission
      form.current?.reset();

    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");

    } finally {
      // Reset CAPTCHA after every sending attempt
      captchaRef.current?.reset();
      setCaptchaToken(null);

      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-[clamp(16px,4vw,40px)] py-16 md:py-24">

      {/* TITLE SECTION */}

      <div className="mb-10">
        <h2 className="font-[Poppins] text-[clamp(1.8rem,8vw,35px)] min-[721px]:text-[35px] font-black tracking-[-0.025em] leading-none max-[720px]:leading-[1.1] text-white mb-2">
          Send A Message
        </h2>

        <div className="w-[190px] h-[6px] bg-[#2B609E] rounded-full mb-4"></div>
      </div>

      {/* MAIN FORM CONTAINER */}

      <div
        className="rounded-[24px] md:rounded-[40px] p-5 sm:p-8 md:p-12 shadow-2xl border border-white/10"
        style={{
          background: "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        }}
      >

        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col gap-8"
          aria-busy={isSubmitting}
        >

          {/* NAME INPUT */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-name"
              className="text-gray-300 font-semibold ml-4"
            >
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="from_name"
              autoComplete="name"
              required
              maxLength={100}
              readOnly={isSubmitting}
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2B609E] transition-all focus:bg-white/20"
              placeholder="Your Name"
            />
          </div>

          {/* EMAIL INPUT */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="text-gray-300 font-semibold ml-4"
            >
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="user_email"
              autoComplete="email"
              required
              maxLength={254}
              readOnly={isSubmitting}
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2B609E] transition-all focus:bg-white/20"
              placeholder="Your Email"
            />
          </div>

          {/* MESSAGE INPUT */}

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-message"
              className="text-gray-300 font-semibold ml-4"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="4"
              required
              maxLength={3000}
              readOnly={isSubmitting}
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white placeholder:text-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-[#2B609E] transition-all focus:bg-white/20"
              placeholder="Type your message here..."
            />
          </div>

          {/* GOOGLE RECAPTCHA */}

          <div className="flex flex-col items-center gap-3">

            <div className="flex justify-center w-full overflow-x-auto py-1">

              <ReCAPTCHA
                ref={captchaRef}
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                theme="dark"
                size="compact"
                onChange={(token) => {
                  setCaptchaToken(token);

                  if (token) {
                    setStatus((previous) =>
                      previous === "captcha" ||
                      previous === "captcha-error"
                        ? ""
                        : previous
                    );
                  }
                }}
                onExpired={() => {
                  setCaptchaToken(null);
                  setStatus("captcha");
                }}
                onErrored={() => {
                  setCaptchaToken(null);
                  setStatus("captcha-error");
                }}
              />

            </div>

          </div>

          {/* SUBMIT BUTTON */}

          <div className="flex justify-center mt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#2B609E] text-white px-10 sm:px-16 md:px-20 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:bg-[#2B609E] hover:scale-105 hover:shadow-[0_0_25px_rgba(43,96,158,0.8)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </div>

          {/* SUCCESS AND ERROR MESSAGES */}

          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >

            {status === "captcha" && !captchaToken && (
              <p className="text-yellow-400 text-center text-sm sm:text-base font-medium">
                Please complete the CAPTCHA verification
                before submitting your message.
              </p>
            )}

            {status === "captcha-error" && (
              <p className="text-red-400 text-center text-sm sm:text-base font-medium">
                CAPTCHA could not load. Please refresh
                the page and try again.
              </p>
            )}

            {status === "success" && (
              <p className="text-green-400 text-center text-sm sm:text-base font-medium">
                Message sent successfully! Thank you for
                reaching out to ACM-W Manipal.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-center text-sm sm:text-base font-medium">
                Unable to send your message. Please try
                again or email us directly at{" "}
                <a
                  href="mailto:acmw.manipal@gmail.com"
                  className="underline break-all"
                >
                  acmw.manipal@gmail.com
                </a>.
              </p>
            )}

          </div>

        </form>
      </div>
    </section>
  );
}
