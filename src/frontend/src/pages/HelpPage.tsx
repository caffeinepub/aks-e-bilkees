import {
  BookOpen,
  Download,
  Heart,
  HelpCircle,
  Image,
  LifeBuoy,
  Mail,
  Share2,
  User,
} from "lucide-react";
import { motion } from "motion/react";

interface HelpSection {
  icon: React.ElementType;
  title: string;
  steps: string[];
  color: string;
}

const helpSections: HelpSection[] = [
  {
    icon: BookOpen,
    title: "How to Browse",
    color: "from-primary/20 to-primary/5",
    steps: [
      "Open the app and log in with your name.",
      "The Home page displays all available poetry, duas, and songs as beautifully styled cards.",
      "Tap any card to open and read the full content.",
      "Use the sidebar menu to navigate between sections.",
    ],
  },
  {
    icon: Heart,
    title: "How to Like",
    color: "from-primary/20 to-primary/5",
    steps: [
      "Tap the heart ❤️ icon on any content card to mark it as a favourite.",
      "The heart turns filled when content is liked.",
      "Tap again to remove it from your favourites.",
      "Liked items are saved to your personal collection.",
    ],
  },
  {
    icon: Download,
    title: "How to Download",
    color: "from-secondary/20 to-secondary/5",
    steps: [
      "Tap the download icon (⬇) on any content card.",
      "The content is saved as a text file to your device.",
      "All your downloads are listed under the Downloads section in the sidebar.",
      "You can re-download at any time from the full content view.",
    ],
  },
  {
    icon: Share2,
    title: "How to Share",
    color: "from-accent/20 to-accent/5",
    steps: [
      "Tap the share icon on any content card or in the full content view.",
      "Copy to Clipboard — copies the full text so you can paste it anywhere.",
      "Save Image Card — generates a beautiful shareable image with the content.",
      "Share via WhatsApp — opens WhatsApp with a pre-filled message and link.",
    ],
  },
  {
    icon: User,
    title: "How to Set Profile Image",
    color: "from-muted/40 to-muted/10",
    steps: [
      "Open the sidebar and tap Profile.",
      "Tap on your current profile avatar to open the image picker.",
      "Choose a photo from your device — it will be uploaded and saved securely.",
      "Your profile image appears across the app and in your account.",
    ],
  },
  {
    icon: Image,
    title: "About Admin Content",
    color: "from-accent/15 to-accent/5",
    steps: [
      "Only the administrator can add, edit, or remove content.",
      "Regular users can browse, like, download, and share existing content.",
      "If you believe you should have admin access, contact support.",
      "All content is reviewed before being published to the app.",
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="px-4 sm:px-6 py-8 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent/10 border border-accent/30 mb-4">
          <HelpCircle className="h-7 w-7 text-accent" />
        </div>
        <h1 className="font-display text-3xl text-accent italic mb-2">
          Help Guide
        </h1>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
          Everything you need to know about using Aks-e-Bilkees — your sanctuary
          of poetry, duas, and sacred songs.
        </p>
        <div className="mt-4 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </motion.div>

      {/* Help Sections */}
      <div className="space-y-5">
        {helpSections.map(({ icon: Icon, title, steps, color }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.09, duration: 0.4 }}
            className="group bg-card border border-border rounded-xl overflow-hidden hover:border-accent/30 transition-smooth shadow-card"
            data-ocid={`help-section-${title.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {/* Section Header */}
            <div
              className={`flex items-center gap-4 px-5 py-4 bg-gradient-to-r ${color}`}
            >
              <div className="h-10 w-10 rounded-lg bg-background/60 backdrop-blur border border-border/50 flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-base font-semibold text-foreground">
                {title}
              </h2>
            </div>

            {/* Steps */}
            <ul className="px-5 py-4 space-y-2.5">
              {steps.map((step, stepIdx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex-shrink-0 mt-0.5 h-5 w-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                    {stepIdx + 1}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Contact / Support */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.4 }}
        className="mt-10 rounded-xl border border-accent/25 bg-gradient-to-br from-accent/8 to-primary/5 p-6"
        data-ocid="help-support"
      >
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
            <LifeBuoy className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">
              Still need help?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              If you're experiencing an issue or have a question not covered
              here, our support team is happy to assist you.
            </p>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-smooth"
              data-ocid="help-support-link"
            >
              <Mail className="h-4 w-4" />
              Contact Caffeine Support →
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
