import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Check,
  Edit3,
  FileText,
  Heart,
  ImageIcon,
  KeyRound,
  Loader2,
  Music,
  Plus,
  Save,
  Shield,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ContentType, ExternalBlob } from "../backend";
import { EmptyState } from "../components/ui/EmptyState";
import { useBackendActor } from "../lib/backend-client";
import { CONTENT_TYPE_LABELS } from "../types/content";
import type { ContentPublic, FaqItem } from "../types/content";

const ADMIN_PIN = "09186114";
const STALE_TIME = 5 * 60 * 1000;
const GC_TIME = 10 * 60 * 1000;

// ─── PIN Gate ────────────────────────────────────────────────────────────────

function PinGate({ onVerified }: { onVerified: () => void }) {
  const { actor, isFetching } = useBackendActor();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [registering, setRegistering] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pin !== ADMIN_PIN) {
      setError("Incorrect PIN. Please try again.");
      setPin("");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      inputRef.current?.focus();
      return;
    }

    if (!actor || isFetching) {
      setError("Not connected to backend. Please wait and try again.");
      return;
    }

    setRegistering(true);
    setError("");
    try {
      await actor._initializeAccessControl();
      onVerified();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.toLowerCase().includes("already") ||
        msg.toLowerCase().includes("initialized") ||
        msg.toLowerCase().includes("unauthorized") ||
        msg.toLowerCase().includes("not authorized")
      ) {
        onVerified();
      } else {
        setError("Failed to connect as admin. Please try again.");
      }
    } finally {
      setRegistering(false);
    }
  }

  const isPending = registering || isFetching;

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.75 0.22 180 / 0.06) 0%, transparent 70%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm z-10"
      >
        <div className="bg-card border border-accent/20 rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-[0_0_20px_oklch(0.75_0.22_180/0.2)]">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                <KeyRound className="h-2.5 w-2.5 text-accent" />
              </div>
            </div>
          </div>
          <div className="text-center mb-2">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-body mb-1">
              Aks-e-Bilkees
            </p>
          </div>
          <div className="text-center mb-6">
            <h2 className="font-display text-2xl text-accent italic mb-1">
              Admin Access
            </h2>
            <p className="text-sm text-muted-foreground">
              Enter your PIN to continue
            </p>
            <div className="mt-3 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="pin-input"
                className="text-xs text-muted-foreground uppercase tracking-widest"
              >
                Security PIN
              </Label>
              <motion.div
                animate={shaking ? { x: [0, -8, 8, -6, 6, -2, 2, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <Input
                  id="pin-input"
                  ref={inputRef}
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value.replace(/\D/g, "").slice(0, 8));
                    if (error) setError("");
                  }}
                  placeholder="••••••••"
                  autoFocus
                  disabled={isPending}
                  className="bg-background border-border/60 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 h-12 text-center text-xl tracking-[0.4em] text-foreground placeholder:tracking-normal transition-smooth"
                  data-ocid="input-admin-pin"
                />
              </motion.div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-destructive mt-1.5 flex items-center gap-1.5"
                >
                  <X className="h-3 w-3 flex-shrink-0" />
                  {error}
                </motion.p>
              )}
            </div>
            <Button
              type="submit"
              disabled={pin.length === 0 || isPending}
              className="w-full h-11 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-display italic transition-smooth"
              data-ocid="btn-pin-continue"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connecting…
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  Continue
                </>
              )}
            </Button>
          </form>
        </div>
        <div
          className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-accent/30"
          aria-hidden
        />
        <div
          className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent/30"
          aria-hidden
        />
        <div
          className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-accent/20"
          aria-hidden
        />
        <div
          className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-accent/20"
          aria-hidden
        />
      </motion.div>
    </div>
  );
}

// ─── Upload Form ──────────────────────────────────────────────────────────────

interface UploadFormProps {
  contentType: ContentType;
  icon: React.ReactNode;
  label: string;
  accentClass: string;
  onSuccess: () => void;
}

function UploadForm({
  contentType,
  icon,
  label,
  accentClass,
  onSuccess,
}: UploadFormProps) {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [fullText, setFullText] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      let coverImageBlob: ExternalBlob | undefined;
      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        coverImageBlob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (pct) => setUploadProgress(pct),
        );
      }
      await actor.createContent({
        title: title.trim(),
        author: "Admin",
        contentType,
        fullText: fullText.trim(),
        coverImageBlob,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      setTitle("");
      setFullText("");
      setCoverFile(null);
      setPreviewUrl(null);
      setUploadProgress(0);
      setSuccessMsg(`${label} uploaded successfully!`);
      setErrorMsg("");
      setTimeout(() => setSuccessMsg(""), 4000);
      onSuccess();
    },
    onError: (err: Error) => {
      const msg = err.message || `Failed to upload ${label.toLowerCase()}.`;
      setErrorMsg(
        msg.includes("Unauthorized") || msg.includes("admin")
          ? "Upload failed: You must be registered as admin. Please re-enter your PIN."
          : msg,
      );
      setUploadProgress(0);
    },
  });

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCoverFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    setErrorMsg("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!title.trim()) {
      setErrorMsg("Title is required.");
      return;
    }
    if (!coverFile) {
      setErrorMsg("Cover image is required.");
      return;
    }
    uploadMutation.mutate();
  }

  const isPending = uploadMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-accent/15 rounded-xl p-5 space-y-4"
      data-ocid={`upload-form-${contentType}`}
    >
      <div className="flex items-center gap-3 pb-2 border-b border-border/50">
        <div
          className={`h-9 w-9 rounded-lg flex items-center justify-center ${accentClass}`}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">
            Upload {label}
          </h3>
          <p className="text-xs text-muted-foreground">
            Title + image required
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor={`title-${contentType}`}
          className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`title-${contentType}`}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrorMsg("");
          }}
          placeholder={`Enter ${label.toLowerCase()} title…`}
          disabled={isPending}
          className="bg-background border-border/60 focus:border-accent/50 transition-smooth"
          data-ocid={`input-title-${contentType}`}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor={`text-${contentType}`}
          className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          Content Text{" "}
          <span className="text-muted-foreground/60">(optional)</span>
        </Label>
        <Textarea
          id={`text-${contentType}`}
          value={fullText}
          onChange={(e) => setFullText(e.target.value)}
          placeholder={`Enter the full ${label.toLowerCase()} text…`}
          rows={3}
          disabled={isPending}
          className="bg-background border-border/60 focus:border-accent/50 resize-none transition-smooth font-display text-sm"
          data-ocid={`input-text-${contentType}`}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Cover Image <span className="text-destructive">*</span>
        </Label>
        <button
          type="button"
          disabled={isPending}
          aria-label="Upload cover image"
          className={`relative w-full rounded-lg border-2 border-dashed transition-smooth cursor-pointer text-left
            ${previewUrl ? "border-accent/40 bg-accent/5" : "border-border/60 hover:border-accent/40 bg-muted/20"}`}
          onClick={() => fileRef.current?.click()}
        >
          {previewUrl ? (
            <div className="relative">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-40 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-background/60 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-smooth">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <ImageIcon className="h-4 w-4" />
                  Change image
                </div>
              </div>
              <button
                type="button"
                onClick={(ev) => {
                  ev.stopPropagation();
                  setCoverFile(null);
                  setPreviewUrl(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="absolute top-2 right-2 h-7 w-7 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-smooth"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-2">
              <div className="h-10 w-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Upload className="h-5 w-5 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground text-center">
                <span className="text-accent font-medium">Click to upload</span>{" "}
                cover image
              </p>
              <p className="text-xs text-muted-foreground/70">
                PNG, JPG, WebP up to 5 MB
              </p>
            </div>
          )}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isPending}
          className="sr-only"
          data-ocid={`input-file-${contentType}`}
        />
      </div>

      {isPending && uploadProgress > 0 && uploadProgress < 100 && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Uploading image…</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-lg px-3 py-2"
          >
            <Check className="h-4 w-4 flex-shrink-0" />
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2"
          >
            <X className="h-4 w-4 flex-shrink-0" />
            {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full h-11 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-display transition-smooth"
        data-ocid={`btn-upload-${contentType}`}
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading…
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" />
            Upload {label}
          </>
        )}
      </Button>
    </form>
  );
}

// ─── Inline Edit Form ─────────────────────────────────────────────────────────

interface EditFormProps {
  item: ContentPublic;
  onCancel: () => void;
  onSaved: () => void;
}

function EditForm({ item, onCancel, onSaved }: EditFormProps) {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  const [title, setTitle] = useState(item.title);
  const [fullText, setFullText] = useState(item.fullText);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    item.coverImageBlob?.getDirectURL() ?? null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      let coverImageBlob: ExternalBlob | undefined;
      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        coverImageBlob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (pct) => setUploadProgress(pct),
        );
      } else if (item.coverImageBlob) {
        coverImageBlob = item.coverImageBlob;
      }
      await actor.deleteContent(item.id);
      await actor.createContent({
        title: title.trim(),
        author: item.author,
        contentType: item.contentType,
        fullText: fullText.trim(),
        coverImageBlob,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      toast.success("Content updated successfully!");
      onSaved();
    },
    onError: (err: Error) => {
      const msg = err.message || "Failed to save changes.";
      setErrorMsg(
        msg.includes("Unauthorized") || msg.includes("admin")
          ? "Update failed: admin permissions required. Please re-enter your PIN."
          : msg,
      );
      setUploadProgress(0);
    },
  });

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCoverFile(file);
    if (file) setPreviewUrl(URL.createObjectURL(file));
    setErrorMsg("");
  }

  const isPending = saveMutation.isPending;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="bg-background border border-accent/25 rounded-xl p-4 space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
      data-ocid="edit-form"
    >
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-display text-sm font-semibold text-accent flex items-center gap-2">
          <Edit3 className="h-3.5 w-3.5" />
          Edit Content
        </h4>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground"
          onClick={onCancel}
          disabled={isPending}
          aria-label="Cancel edit"
        >
          <X className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground uppercase tracking-wider">
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrorMsg("");
          }}
          placeholder="Content title…"
          disabled={isPending}
          className="bg-card border-border/60 focus:border-accent/50 h-9 text-sm transition-smooth"
          data-ocid="input-edit-title"
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground uppercase tracking-wider">
          Content Text
        </Label>
        <Textarea
          value={fullText}
          onChange={(e) => setFullText(e.target.value)}
          placeholder="Content text…"
          rows={3}
          disabled={isPending}
          className="bg-card border-border/60 focus:border-accent/50 resize-none transition-smooth text-sm"
          data-ocid="input-edit-text"
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground uppercase tracking-wider">
          Cover Image
        </Label>
        <div className="flex items-center gap-3">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Cover"
              className="h-14 w-14 rounded-lg object-cover border border-border/40 flex-shrink-0"
            />
          )}
          <button
            type="button"
            disabled={isPending}
            onClick={() => fileRef.current?.click()}
            className="flex-1 h-10 rounded-lg border border-dashed border-border/60 hover:border-accent/40 bg-muted/20 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth"
            aria-label="Change cover image"
          >
            <ImageIcon className="h-4 w-4" />
            {previewUrl ? "Change image" : "Add image"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isPending}
            className="sr-only"
            data-ocid="input-edit-file"
          />
        </div>
      </div>

      {isPending && uploadProgress > 0 && uploadProgress < 100 && (
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}

      {errorMsg && (
        <p className="text-xs text-destructive flex items-center gap-1.5">
          <X className="h-3 w-3 flex-shrink-0" />
          {errorMsg}
        </p>
      )}

      <div className="flex gap-2 pt-1">
        <Button
          type="button"
          disabled={isPending || !title.trim()}
          onClick={() => saveMutation.mutate()}
          className="flex-1 h-9 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-display transition-smooth"
          data-ocid="btn-save-edit"
        >
          {isPending ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 px-4 text-sm"
          onClick={onCancel}
          disabled={isPending}
          data-ocid="btn-cancel-edit"
        >
          Cancel
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Content List ─────────────────────────────────────────────────────────────

interface ContentListProps {
  items: ContentPublic[];
  contentType: ContentType;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
  deletingId: bigint | null;
}

function ContentList({
  items,
  contentType,
  onDelete,
  isDeleting,
  deletingId,
}: ContentListProps) {
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const filtered = items.filter((c) => c.contentType === contentType);

  if (filtered.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-6 italic">
        No {CONTENT_TYPE_LABELS[contentType].toLowerCase()} uploaded yet.
      </p>
    );
  }

  return (
    <div className="space-y-2" data-ocid={`list-${contentType}`}>
      <AnimatePresence mode="popLayout">
        {filtered.map((item) => (
          <motion.div
            key={item.id.toString()}
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-2"
          >
            <div
              className="flex items-center gap-3 bg-background border border-border/60 rounded-lg px-4 py-3"
              data-ocid="content-list-item"
            >
              {item.coverImageBlob && (
                <img
                  src={item.coverImageBlob.getDirectURL()}
                  alt={item.title}
                  className="h-10 w-10 rounded-md object-cover flex-shrink-0 border border-border/40"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-medium text-foreground truncate">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-muted-foreground">
                    {item.likeCount.toString()} likes
                  </span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">
                    {item.downloadCount.toString()} downloads
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-accent flex-shrink-0 transition-smooth"
                onClick={() =>
                  setEditingId(editingId === item.id ? null : item.id)
                }
                disabled={isDeleting && deletingId === item.id}
                aria-label={`Edit ${item.title}`}
                data-ocid="btn-edit-item"
              >
                <Edit3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive flex-shrink-0 transition-smooth"
                onClick={() => onDelete(item.id)}
                disabled={isDeleting && deletingId === item.id}
                aria-label={`Delete ${item.title}`}
                data-ocid="btn-delete-item"
              >
                {isDeleting && deletingId === item.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </div>

            <AnimatePresence>
              {editingId === item.id && (
                <EditForm
                  item={item}
                  onCancel={() => setEditingId(null)}
                  onSaved={() => setEditingId(null)}
                />
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── Section Card ─────────────────────────────────────────────────────────────

interface SectionCardProps {
  contentType: ContentType;
  icon: React.ReactNode;
  label: string;
  accentClass: string;
  items: ContentPublic[];
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
  deletingId: bigint | null;
  onUploadSuccess: () => void;
}

function SectionCard({
  contentType,
  icon,
  label,
  accentClass,
  items,
  onDelete,
  isDeleting,
  deletingId,
  onUploadSuccess,
}: SectionCardProps) {
  const filtered = items.filter((c) => c.contentType === contentType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-subtle"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/60 bg-muted/20">
        <div className="flex items-center gap-3">
          <div
            className={`h-8 w-8 rounded-lg flex items-center justify-center ${accentClass}`}
          >
            {icon}
          </div>
          <h3 className="font-display text-base font-semibold text-foreground">
            {label}
          </h3>
          <Badge variant="outline" className="text-xs">
            {filtered.length}
          </Badge>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <UploadForm
          contentType={contentType}
          icon={icon}
          label={label}
          accentClass={accentClass}
          onSuccess={onUploadSuccess}
        />

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border/50" />
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Uploaded {label}
          </span>
          <div className="flex-1 h-px bg-border/50" />
        </div>

        <ContentList
          items={items}
          contentType={contentType}
          onDelete={onDelete}
          isDeleting={isDeleting}
          deletingId={deletingId}
        />
      </div>
    </motion.div>
  );
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────

interface FaqFormState {
  question: string;
  answer: string;
}
const defaultFaqForm: FaqFormState = { question: "", answer: "" };

function FaqSection({
  faqs,
  actor,
}: {
  faqs: FaqItem[];
  actor: ReturnType<typeof useBackendActor>["actor"];
}) {
  const qc = useQueryClient();
  const [form, setForm] = useState<FaqFormState>(defaultFaqForm);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (editingId !== null) {
        await actor.updateFaq(editingId, {
          question: form.question.trim(),
          answer: form.answer.trim(),
        });
      } else {
        await actor.createFaq({
          question: form.question.trim(),
          answer: form.answer.trim(),
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["faqs"] });
      setForm(defaultFaqForm);
      setEditingId(null);
      setShowForm(false);
      toast.success(editingId !== null ? "FAQ updated!" : "FAQ added!");
    },
    onError: () => setErrorMsg("Failed to save FAQ."),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      setDeletingId(id);
      await actor.deleteFaq(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["faqs"] });
      toast.success("FAQ deleted.");
      setDeletingId(null);
    },
    onError: () => {
      toast.error("Failed to delete FAQ.");
      setDeletingId(null);
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!form.question.trim() || !form.answer.trim()) {
      setErrorMsg("Both question and answer are required.");
      return;
    }
    saveMutation.mutate();
  }

  function startEdit(faq: FaqItem) {
    setForm({ question: faq.question, answer: faq.answer });
    setEditingId(faq.id);
    setShowForm(true);
  }

  return (
    <div className="space-y-5">
      {!showForm && (
        <Button
          className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setForm(defaultFaqForm);
          }}
          data-ocid="btn-add-faq"
        >
          <Plus className="h-4 w-4" />
          Add FAQ
        </Button>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            onSubmit={handleSubmit}
            className="bg-card border border-accent/20 rounded-xl p-5 space-y-4 max-w-xl"
            data-ocid="faq-form"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-semibold text-foreground">
                {editingId !== null ? "Edit FAQ" : "New FAQ"}
              </h4>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setErrorMsg("");
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="faq-q"
                className="text-xs text-muted-foreground uppercase tracking-wider"
              >
                Question <span className="text-destructive">*</span>
              </Label>
              <Input
                id="faq-q"
                value={form.question}
                onChange={(e) => {
                  setForm({ ...form, question: e.target.value });
                  setErrorMsg("");
                }}
                placeholder="What is…"
                disabled={saveMutation.isPending}
                className="bg-background"
                data-ocid="input-faq-question"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="faq-a"
                className="text-xs text-muted-foreground uppercase tracking-wider"
              >
                Answer <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="faq-a"
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                placeholder="The answer…"
                rows={3}
                disabled={saveMutation.isPending}
                className="bg-background resize-none"
                data-ocid="input-faq-answer"
              />
            </div>
            {errorMsg && (
              <p className="text-sm text-destructive flex items-center gap-1.5">
                <X className="h-3.5 w-3.5" />
                {errorMsg}
              </p>
            )}
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={saveMutation.isPending}
                className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth"
                data-ocid="btn-submit-faq"
              >
                {saveMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" />{" "}
                    {editingId !== null ? "Update" : "Save"}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setErrorMsg("");
                }}
              >
                Cancel
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {faqs.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-10 w-10" />}
          title="No FAQs yet"
          description="Add FAQs to help your users."
          data-ocid="empty-state-faq"
        />
      ) : (
        <div className="space-y-2 max-w-2xl" data-ocid="faq-list">
          {faqs.map((faq) => (
            <div
              key={faq.id.toString()}
              className="flex items-start gap-3 bg-card border border-border rounded-lg px-4 py-3"
              data-ocid="faq-item"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {faq.question}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {faq.answer}
                </p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-accent transition-smooth"
                  onClick={() => startEdit(faq)}
                  aria-label="Edit FAQ"
                  data-ocid="btn-edit-faq"
                >
                  <Edit3 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive transition-smooth"
                  onClick={() => deleteMutation.mutate(faq.id)}
                  disabled={deleteMutation.isPending && deletingId === faq.id}
                  aria-label="Delete FAQ"
                  data-ocid="btn-delete-faq"
                >
                  {deleteMutation.isPending && deletingId === faq.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Section configs ──────────────────────────────────────────────────────────

const SECTIONS = [
  {
    contentType: ContentType.poetry,
    label: "Poetry",
    icon: <BookOpen className="h-4 w-4" />,
    accentClass: "bg-primary/15 text-primary",
  },
  {
    contentType: ContentType.dua,
    label: "Dua",
    icon: <Heart className="h-4 w-4" />,
    accentClass: "bg-accent/15 text-accent",
  },
  {
    contentType: ContentType.song,
    label: "Song",
    icon: <Music className="h-4 w-4" />,
    accentClass: "bg-chart-2/15 text-chart-2",
  },
] as const;

// ─── Admin Panel (after PIN) ──────────────────────────────────────────────────

function AdminPanel() {
  const { actor, isFetching } = useBackendActor();
  const qc = useQueryClient();
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const { data: contents = [], isLoading: loadingContents } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
  });

  const { data: faqs = [], isLoading: loadingFaqs } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor,
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
  });

  const deleteContentMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      setDeletingId(id);
      await actor.deleteContent(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      toast.success("Item deleted.");
      setDeletingId(null);
    },
    onError: (err: Error) => {
      const msg = err.message || "Failed to delete item.";
      toast.error(
        msg.includes("Unauthorized") || msg.includes("admin")
          ? "Delete failed: admin permissions required."
          : "Failed to delete item.",
      );
      setDeletingId(null);
    },
  });

  const isLoading = loadingContents || loadingFaqs || isFetching;

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
          <Shield className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Admin Panel
          </h2>
          <p className="text-xs text-muted-foreground">
            Upload, edit &amp; manage all content
          </p>
        </div>
        {isLoading && (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground ml-auto" />
        )}
      </motion.div>

      <Tabs defaultValue="poetry" className="space-y-6">
        <TabsList className="bg-muted/50 border border-border w-full">
          {SECTIONS.map(({ contentType, label, icon }) => {
            const count = (contents as ContentPublic[]).filter(
              (c) => c.contentType === contentType,
            ).length;
            return (
              <TabsTrigger
                key={contentType}
                value={contentType}
                className="gap-1.5 flex-1 data-[state=active]:text-accent text-xs"
                data-ocid={`tab-${contentType}`}
              >
                {icon}
                {label}
                <Badge
                  variant="outline"
                  className="text-[10px] px-1 py-0 h-4 ml-0.5"
                >
                  {count}
                </Badge>
              </TabsTrigger>
            );
          })}
          <TabsTrigger
            value="faq"
            className="gap-1.5 flex-1 data-[state=active]:text-accent text-xs"
            data-ocid="tab-faq"
          >
            <FileText className="h-3.5 w-3.5" />
            FAQs
            <Badge
              variant="outline"
              className="text-[10px] px-1 py-0 h-4 ml-0.5"
            >
              {faqs.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {SECTIONS.map(({ contentType, label, icon, accentClass }) => (
          <TabsContent key={contentType} value={contentType}>
            <SectionCard
              contentType={contentType}
              icon={icon}
              label={label}
              accentClass={accentClass}
              items={contents as ContentPublic[]}
              onDelete={(id) => deleteContentMutation.mutate(id)}
              isDeleting={deleteContentMutation.isPending}
              deletingId={deletingId}
              onUploadSuccess={() => {}}
            />
          </TabsContent>
        ))}

        <TabsContent value="faq">
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-subtle">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border/60 bg-muted/20">
              <div className="h-8 w-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                <FileText className="h-4 w-4" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground">
                Frequently Asked Questions
              </h3>
              <Badge variant="outline" className="text-xs">
                {faqs.length}
              </Badge>
            </div>
            <div className="p-5">
              <FaqSection faqs={faqs as FaqItem[]} actor={actor} />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [pinVerified, setPinVerified] = useState(false);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      data-ocid="admin-page"
    >
      {/* Subtle background gradient matching blue ocean theme */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.20 0.04 210 / 0.5) 0%, transparent 60%)",
        }}
      />

      {/* Admin header bar */}
      <header className="relative z-10 border-b border-border/60 bg-card/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
            <Shield className="h-3.5 w-3.5 text-accent" />
          </div>
          <span className="font-display italic text-accent text-base">
            Aks-e-Bilkees
          </span>
          <span className="text-border/60 text-xs select-none">·</span>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Admin
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {!pinVerified ? (
            <motion.div
              key="pin-gate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <PinGate onVerified={() => setPinVerified(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="admin-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <AdminPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Toast notifications */}
      <Toaster position="bottom-right" />
    </div>
  );
}
