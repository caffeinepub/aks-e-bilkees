import { useQuery } from "@tanstack/react-query";
import { MessageSquare, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useBackendActor } from "../lib/backend-client";

export default function FaqPage() {
  const { actor, isFetching } = useBackendActor();
  const [openId, setOpenId] = useState<string | null>(null);

  const { data: faqs = [], isLoading } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor && !isFetching,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 py-8 max-w-3xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent/10 border border-accent/30 mb-4">
          <MessageSquare className="h-7 w-7 text-accent" />
        </div>
        <h1 className="font-display text-3xl text-accent italic mb-2">
          Frequently Asked Questions
        </h1>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Find answers to the most common questions about Aks-e-Bilkees.
        </p>
        <div className="mt-4 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </motion.div>

      {/* FAQ Content */}
      {faqs.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <EmptyState
            icon={<Sparkles className="h-14 w-14" />}
            title="No FAQs yet"
            description="Frequently asked questions will appear here once the administrator adds them."
            data-ocid="empty-state-faq"
          />
        </motion.div>
      ) : (
        <div className="space-y-3" data-ocid="faq-list">
          {faqs.map((faq, i) => {
            const id = faq.id.toString();
            const isOpen = openId === id;

            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
                className={`bg-card border rounded-xl overflow-hidden transition-smooth shadow-card
                  ${isOpen ? "border-accent/40 shadow-elevated" : "border-border hover:border-accent/25"}`}
                data-ocid="faq-item"
              >
                {/* Question Toggle */}
                <button
                  type="button"
                  className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-muted/20 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-inset"
                  onClick={() => setOpenId(isOpen ? null : id)}
                  aria-expanded={isOpen}
                  data-ocid="faq-toggle"
                >
                  {/* Accent dot indicator */}
                  <span
                    className={`flex-shrink-0 h-2 w-2 rounded-full transition-smooth ${isOpen ? "bg-accent" : "bg-muted-foreground/30"}`}
                  />
                  <span className="flex-1 font-display text-sm font-semibold text-foreground leading-snug pr-2">
                    {faq.question}
                  </span>
                  {/* Chevron */}
                  <span
                    className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center border transition-smooth
                      ${isOpen ? "border-accent/50 bg-accent/10 rotate-180 text-accent" : "border-border/60 text-muted-foreground"}`}
                    aria-hidden
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>

                {/* Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1">
                        <div className="border-t border-accent/15 pt-4">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Footer Note */}
      {faqs.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center text-xs text-muted-foreground/60"
          data-ocid="faq-footer-note"
        >
          Can't find what you're looking for?{" "}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-smooth underline underline-offset-2"
          >
            Contact support
          </a>
        </motion.p>
      )}
    </div>
  );
}
