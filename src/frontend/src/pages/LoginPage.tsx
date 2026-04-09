import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuthStore } from "../stores/auth-store";

const DECORATION_DOTS = Array.from({ length: 12 }, (_, i) => `dot-${i}`);

export default function LoginPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      toast.error("Please enter your name");
      return;
    }

    setLoading(true);
    try {
      // Store the name in the auth store — no backend call needed at login.
      // The name is the only credential required. Backend profile sync
      // happens on the home page once the actor is available.
      login({ name: trimmedName, isAdmin: false });

      // Navigate after state is set in the Zustand store.
      await router.navigate({ to: "/" });
    } catch (err) {
      console.error("[LoginPage] Login failed:", err);
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      toast.error(`Login failed: ${message}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/generated/login-bg.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]" />

      {/* Glowing orbs */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.45 0.22 210 / 0.6), transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.22 180 / 0.5), transparent 70%)",
        }}
      />
      <div
        className="absolute top-[40%] left-[5%] w-[300px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.18 190 / 0.6), transparent 70%)",
        }}
      />

      {/* Decorative dot ring */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        {DECORATION_DOTS.map((dotKey, i) => {
          const angle = (i / DECORATION_DOTS.length) * 360;
          const radius = 300;
          const x = Math.cos((angle * Math.PI) / 180) * radius;
          const y = Math.sin((angle * Math.PI) / 180) * radius;
          return (
            <motion.div
              key={dotKey}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.25, scale: 1 }}
              transition={{ delay: 0.05 * i + 0.4, duration: 0.6 }}
              className="absolute w-1.5 h-1.5 rounded-full bg-accent/60"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            />
          );
        })}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md mx-auto px-4"
      >
        {/* Top ornament */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 justify-center mb-8"
          aria-hidden
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/50" />
          <span className="text-accent/70 text-xl">✦</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/50" />
        </motion.div>

        {/* App title */}
        <div className="text-center mb-3">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="font-display text-5xl sm:text-6xl italic gold-shimmer mb-1 leading-tight"
            style={{ letterSpacing: "-0.01em" }}
          >
            Aks-e-bilkees
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-accent/80 text-lg font-body tracking-widest uppercase mt-2"
          >
            Poetry • Duas • Songs
          </motion.p>
        </div>

        {/* Bottom ornament */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="flex items-center gap-3 justify-center mt-6 mb-10"
          aria-hidden
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/30" />
          <span className="text-accent/40 text-xs">◆ ◆ ◆</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/30" />
        </motion.div>

        {/* Login card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="bg-card/80 backdrop-blur-xl border border-accent/20 rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
            <p className="text-center text-muted-foreground/80 text-sm mb-7 font-body tracking-wide">
              Enter your name and begin your journey
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-foreground/90 tracking-wide"
                >
                  Your Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aks-e-bilkees"
                  autoComplete="given-name"
                  className="bg-background/60 border-border/60 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 h-11 text-foreground placeholder:text-muted-foreground/40 transition-smooth"
                  data-ocid="input-name"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  data-ocid="btn-login"
                  className="w-full h-12 font-display text-base italic tracking-wide transition-smooth relative overflow-hidden group"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.22 195) 0%, oklch(0.65 0.20 185) 50%, oklch(0.52 0.22 195) 100%)",
                    color: "oklch(0.98 0.004 250)",
                    border: "none",
                    boxShadow: "0 0 24px oklch(0.65 0.22 190 / 0.4)",
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <span className="inline-block w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        <span>Signing in...</span>
                      </>
                    ) : (
                      <>
                        <span>✦</span>
                        <span>Discover</span>
                        <span>·</span>
                        <span>Enter the Sanctuary</span>
                      </>
                    )}
                  </span>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.62 0.22 190) 0%, oklch(0.75 0.18 180) 50%, oklch(0.62 0.22 190) 100%)",
                    }}
                    aria-hidden
                  />
                </Button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Footer tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-xs text-muted-foreground/40 mt-8 font-body tracking-wide"
        >
          A sacred space for faith, love and poetry
        </motion.p>
      </motion.div>
    </div>
  );
}
