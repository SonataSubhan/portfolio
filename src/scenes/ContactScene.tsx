"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, User, MessageSquare } from "lucide-react";
import MouseReactiveBackground from "@/components/MouseReactiveBackground";

const Field = (props: any) => {
  const { label, icon: Icon, children } = props;
  return (
    <div className="group">
      <label className="flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">
        <Icon className="w-3 h-3" />
        {label}
      </label>
      {children}
    </div>
  );
};

export default function ContactScene() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (key: string) => (e: any) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1400);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-0 flex items-center justify-center p-8 md:p-24 overflow-hidden"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
    >
      <MouseReactiveBackground />
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] via-transparent to-transparent" />
      </div>

      <div className="w-full max-w-5xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="space-y-8">
          <motion.div
            className="font-mono text-accent text-xs tracking-widest uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            [04] Contact
          </motion.div>

          <motion.h2
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            LET&apos;S BUILD
            <br />
            <span className="text-accent">SOMETHING.</span>
          </motion.h2>

          <motion.p
            className="text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Have a project in mind, a technical challenge worth solving, or just
            want to talk architecture? I&apos;m always interested in work that
            pushes what&apos;s possible.
          </motion.p>

          <motion.div
            className="flex flex-col gap-3 font-mono text-sm pt-4 border-t border-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <a
              href="mailto:hello@example.com"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              data-cursor="MAIL"
            >
              hello@example.com
            </a>
            <a
              href="https://github.com/username"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              data-cursor="OPEN"
            >
              github.com/username
            </a>
            <a
              href="https://linkedin.com/in/username"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              data-cursor="OPEN"
            >
              linkedin.com/in/username
            </a>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
              className="flex flex-col items-center justify-center gap-6 text-center p-12 border border-accent/30 rounded-xl bg-accent/[0.04] h-[420px]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 14,
                  delay: 0.1,
                }}
              >
                <CheckCircle className="w-16 h-16 text-accent" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  I&apos;ll get back to you within 24 hours.
                </p>
              </div>
              <button
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", email: "", message: "" });
                }}
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest"
                data-cursor="SEND"
              >
                Send another →
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-5"
            >
              <Field label="Name" icon={User}>
                <input
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  required
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 font-sans text-sm outline-none focus:border-accent/60 transition-colors duration-200"
                />
              </Field>

              <Field label="Email" icon={Mail}>
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 font-sans text-sm outline-none focus:border-accent/60 transition-colors duration-200"
                />
              </Field>

              <Field label="Message" icon={MessageSquare}>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  placeholder="What are you building?"
                  required
                  rows={5}
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/40 font-sans text-sm outline-none focus:border-accent/60 transition-colors duration-200 resize-none"
                />
              </Field>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-3 py-4 bg-accent text-accent-foreground font-bold rounded-lg font-sans tracking-wide disabled:opacity-60 transition-opacity"
                data-cursor="SEND"
              >
                {sending ? (
                  <motion.div
                    className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
