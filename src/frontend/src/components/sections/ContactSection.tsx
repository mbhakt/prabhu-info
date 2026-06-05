import { enquiryServices } from "@/data";
import { useSubmitEnquiry } from "@/hooks/useQueries";
import type { EnquiryForm } from "@/types";
import {
  AlertCircle,
  CheckCircle2,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Github, href: "#", label: "GitHub" },
];

const indianPhoneRegex = /^[6-9]\d{9}$/;

export function ContactSection() {
  const { mutate, isPending, isSuccess, isError, error } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EnquiryForm>({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      company: "",
      serviceRequired: "",
      message: "",
    },
  });

  const onSubmit = (data: EnquiryForm) => {
    mutate(data, {
      onSuccess: () => {
        setSubmitted(true);
        reset();
      },
    });
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 overflow-hidden bg-[#0f0f1a]"
      data-ocid="contact.section"
    >
      {/* Gradient accent on left */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-[#7C3AED]/10 via-[#2563EB]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#06B6D4]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
            Ready to transform your business? Let&apos;s talk about your
            project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column — Company Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Prabhu Info
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 flex items-center justify-center flex-shrink-0 border border-white/10">
                    <MapPin className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">Address</p>
                    <p className="text-white/60 text-sm mt-0.5">
                      123 Tech Park, Bejai, Mangalore, Karnataka 575004, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Phone className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">Phone</p>
                    <p className="text-white/60 text-sm mt-0.5">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Mail className="w-5 h-5 text-[#06B6D4]" />
                  </div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">Email</p>
                    <p className="text-white/60 text-sm mt-0.5">
                      info@prabhuinfo.in
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-105"
              data-ocid="contact.whatsapp_button"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  data-ocid={`contact.social_${social.label.toLowerCase()}_link`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Map Placeholder Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#7C3AED]/10 via-[#2563EB]/5 to-[#06B6D4]/10 p-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7C3AED]/10 rounded-full blur-2xl" />
              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#7C3AED]/30">
                  <Navigation className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">Mangalore, India</p>
                  <p className="text-white/50 text-sm mt-1">
                    12.9141° N, 74.8560° E
                  </p>
                  <p className="text-white/40 text-xs mt-2">
                    Coastal city in Karnataka, known as the Silicon Beach of
                    India
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
                <MapPin className="w-3 h-3" />
                <span>Bejai, Mangalore — 575004</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-display font-semibold text-white mb-6">
                Send Us a Message
              </h3>

              {submitted && isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    Thank you!
                  </h4>
                  <p className="text-white/60 text-sm max-w-xs">
                    We&apos;ll be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm text-[#7C3AED] hover:text-[#2563EB] transition-colors"
                    data-ocid="contact.send_another_button"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register("name", { required: "Name is required" })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200"
                      data-ocid="contact.name_input"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Phone <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register("phone", {
                        required: "Phone is required",
                        pattern: {
                          value: indianPhoneRegex,
                          message:
                            "Enter a valid 10-digit Indian mobile number",
                        },
                      })}
                      placeholder="9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200"
                      data-ocid="contact.phone_input"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200"
                      data-ocid="contact.email_input"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      {...register("company")}
                      placeholder="Your company name (optional)"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200"
                      data-ocid="contact.company_input"
                    />
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="serviceRequired"
                      {...register("serviceRequired")}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200 appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.4)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                      }}
                      data-ocid="contact.service_select"
                    >
                      <option value="" className="bg-[#1a1a2e]">
                        Select a service
                      </option>
                      {enquiryServices.map((service) => (
                        <option
                          key={service}
                          value={service}
                          className="bg-[#1a1a2e]"
                        >
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-white/80 mb-1.5"
                    >
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      {...register("message", {
                        required: "Message is required",
                        minLength: {
                          value: 10,
                          message: "Message must be at least 10 characters",
                        },
                      })}
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all duration-200 resize-none"
                      data-ocid="contact.message_textarea"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Error State */}
                  {isError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                      data-ocid="contact.error_state"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>
                        {error instanceof Error
                          ? error.message
                          : "Something went wrong. Please try again."}
                      </span>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] text-white font-semibold text-sm hover:opacity-90 hover:shadow-lg hover:shadow-[#7C3AED]/25 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    data-ocid="contact.submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
