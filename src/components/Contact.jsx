import { useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle, FiGithub, FiArrowUpRight } from "react-icons/fi";
import { SectionWrapper } from "../hoc";
import { socials } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import Magnetic from "./ui/Magnetic";

const Field = ({ label, name, type = "text", value, onChange, textarea = false }) => {
  const shared = {
    id: name,
    name,
    value,
    onChange,
    required: true,
    placeholder: " ",
    className:
      "peer w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 pt-6 pb-2.5 text-white outline-none transition focus:border-cyan-300/70 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.1)]",
  };
  return (
    <div className="relative">
      {textarea ? <textarea rows={5} {...shared} className={`${shared.className} resize-none`} /> : <input type={type} {...shared} />}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-4 text-secondary text-sm origin-left transition-all duration-200
                   peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-cyan-300
                   peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-75"
      >
        {label}
      </label>
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { name: form.name, email: form.email, message: form.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("success");
          setForm({ name: "", email: "", message: "" });
          setTimeout(() => setStatus("idle"), 5000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
        }
      );
  };

  return (
    <>
      <SectionHeading index="05" eyebrow="Get in touch" title="Contact" />

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <motion.div variants={fadeIn("right", "", 0.1, 0.9)}>
          <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
            Let's build something <span className="text-gradient">remarkable</span> together.
          </h3>
          <p className="mt-6 text-lg text-secondary max-w-md leading-relaxed">
            Have a project in mind, an opportunity, or just want to say hi? Drop a message — I read every one.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-sm text-secondary">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping2" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {socials.map((s) => (
              <Magnetic key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <FiGithub /> {s.name} <FiArrowUpRight />
                </a>
              </Magnetic>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeIn("left", "", 0.2, 0.9)}>
          <SpotlightCard>
            <form onSubmit={handleSubmit} className="p-6 sm:p-9 flex flex-col gap-5">
              <Field label="Your name" name="name" value={form.name} onChange={handleChange} />
              <Field label="Your email" name="email" type="email" value={form.email} onChange={handleChange} />
              <Field label="Your message" name="message" value={form.message} onChange={handleChange} textarea />

              <button type="submit" disabled={status === "loading"} className="btn btn-primary justify-center disabled:opacity-70">
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <FiSend /> Send message
                  </>
                )}
              </button>

              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.p
                    key="ok"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-emerald-300"
                  >
                    <FiCheckCircle /> Message sent — I'll get back to you soon!
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    key="err"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-rose-300"
                  >
                    <FiAlertCircle /> Couldn't send the message. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact", "Say hello");
