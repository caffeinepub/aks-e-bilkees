import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  Camera,
  Download,
  Edit3,
  Heart,
  LogOut,
  Save,
  Shield,
  Star,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useBackendActor } from "../lib/backend-client";
import { useAuthStore } from "../stores/auth-store";

export default function ProfilePage() {
  const { actor, isFetching } = useBackendActor();
  const { user, updateProfile, logout } = useAuthStore();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const p = await actor.getCallerUserProfile();
      if (p?.profileImageBlob) setImageUrl(p.profileImageBlob.getDirectURL());
      if (p?.name) setName(p.name);
      return p;
    },
    enabled: !!actor && !isFetching,
  });

  const { data: likedIds } = useQuery({
    queryKey: ["liked-ids"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLikedContentIds();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: downloads } = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDownloads();
    },
    enabled: !!actor && !isFetching,
  });

  const saveMutation = useMutation({
    mutationFn: async ({ name }: { name: string }) => {
      if (!actor) return;
      await actor.saveCallerUserProfile(name);
    },
    onSuccess: (_, vars) => {
      updateProfile({ name: vars.name });
      qc.invalidateQueries({ queryKey: ["profile"] });
      setIsEditing(false);
      toast.success("Profile saved successfully.");
    },
    onError: () => toast.error("Failed to save profile."),
  });

  const imageMutation = useMutation({
    mutationFn: async (file: File) => {
      if (!actor) return;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      await actor.saveCallerProfileImage(blob);
    },
    onSuccess: () => {
      setUploadProgress(0);
      qc.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Profile photo updated!");
    },
    onError: () => {
      setUploadProgress(0);
      toast.error("Failed to upload image.");
    },
  });

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const trimName = name.trim();
    if (!trimName) {
      toast.error("Please enter a valid name.");
      return;
    }
    saveMutation.mutate({ name: trimName });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB.");
      return;
    }
    setImageUrl(URL.createObjectURL(file));
    imageMutation.mutate(file);
  }

  function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }

  function cancelEdit() {
    setName(user?.name ?? profile?.name ?? "");
    setIsEditing(false);
  }

  const displayName = user?.name ?? profile?.name ?? "Guest";
  const initials = displayName.slice(0, 2).toUpperCase();
  const likedCount = likedIds?.length ?? 0;
  const downloadCount = downloads?.length ?? 0;

  const stats = [
    { icon: Heart, label: "Liked", value: likedCount, color: "text-rose-400" },
    {
      icon: Download,
      label: "Downloaded",
      value: downloadCount,
      color: "text-primary",
    },
  ];

  return (
    <div className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="font-display text-3xl text-accent italic">
              My Profile
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage your identity and preferences
            </p>
          </div>
          <ThemeToggle />
        </motion.div>

        {/* Avatar & Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden border border-accent/30 bg-card shadow-elevated"
          style={{
            boxShadow:
              "0 0 0 1px oklch(0.72 0.18 70 / 0.15), 0 8px 32px oklch(0.72 0.18 70 / 0.08)",
          }}
        >
          {/* Decorative gold top bar */}
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.72 0.18 70 / 0.8) 0%, oklch(0.85 0.12 80 / 1) 50%, oklch(0.72 0.18 70 / 0.8) 100%)",
            }}
          />

          <div className="p-8">
            {/* Avatar area */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                {isLoading ? (
                  <Skeleton className="h-28 w-28 rounded-full" />
                ) : (
                  <Avatar
                    className="h-28 w-28 cursor-pointer"
                    style={{
                      boxShadow:
                        "0 0 0 3px oklch(0.72 0.18 70 / 0.4), 0 0 0 6px oklch(0.72 0.18 70 / 0.12)",
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    data-ocid="avatar-profile"
                  >
                    <AvatarImage
                      src={
                        imageUrl ?? profile?.profileImageBlob?.getDirectURL()
                      }
                      alt={displayName}
                    />
                    <AvatarFallback
                      className="font-display text-3xl"
                      style={{
                        background: "oklch(0.72 0.18 70 / 0.15)",
                        color: "oklch(0.72 0.18 70)",
                      }}
                    >
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                )}

                {/* Camera overlay */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{ background: "oklch(0.13 0.025 255 / 0.65)" }}
                  aria-label="Change profile photo"
                  data-ocid="btn-change-photo"
                >
                  <Camera className="h-7 w-7 text-accent" />
                </button>

                {/* Upload badge */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 h-9 w-9 rounded-full flex items-center justify-center shadow-elevated transition-smooth hover:scale-110 active:scale-95"
                  style={{
                    background: "oklch(0.72 0.18 70)",
                    color: "oklch(0.13 0.025 255)",
                  }}
                  aria-label="Upload photo"
                  data-ocid="btn-upload-photo"
                >
                  <Camera className="h-4 w-4" />
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
                data-ocid="input-profile-image"
              />

              {/* Upload progress */}
              {imageMutation.isPending && (
                <div className="w-full max-w-48">
                  <div className="h-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${uploadProgress}%`,
                        background: "oklch(0.72 0.18 70)",
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-1.5 animate-pulse">
                    Uploading… {uploadProgress}%
                  </p>
                </div>
              )}

              {/* Name display */}
              {!isEditing && (
                <div className="text-center">
                  <h2 className="font-display text-2xl text-foreground italic">
                    {displayName}
                  </h2>
                  {user?.isAdmin && (
                    <div className="flex items-center justify-center gap-1.5 mt-2">
                      <Shield className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs text-primary font-medium">
                        Administrator
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Edit button */}
              {!isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="gap-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60 transition-smooth"
                  data-ocid="btn-edit-profile"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Profile
                </Button>
              )}
            </div>

            {/* Edit Form */}
            {isEditing && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSave}
                className="mt-6 space-y-4 max-w-sm mx-auto"
              >
                <div className="space-y-2">
                  <Label
                    htmlFor="profile-name"
                    className="text-muted-foreground text-xs uppercase tracking-wider"
                  >
                    Name
                  </Label>
                  <Input
                    id="profile-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-background border-border focus:border-accent/60"
                    data-ocid="input-profile-name"
                  />
                </div>
                <div className="flex gap-3 pt-1">
                  <Button
                    type="submit"
                    className="flex-1 gap-2 transition-smooth"
                    style={{
                      background: "oklch(0.72 0.18 70)",
                      color: "oklch(0.13 0.025 255)",
                    }}
                    disabled={saveMutation.isPending}
                    data-ocid="btn-save-profile"
                  >
                    <Save className="h-4 w-4" />
                    {saveMutation.isPending ? "Saving…" : "Save Changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={cancelEdit}
                    className="gap-2 border-border hover:border-destructive/50 hover:text-destructive transition-smooth"
                    data-ocid="btn-cancel-edit"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </motion.form>
            )}
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 flex flex-col items-center gap-2 transition-smooth hover:border-accent/30"
              style={{ boxShadow: "0 0 0 1px oklch(0.72 0.18 70 / 0.06)" }}
              data-ocid={`stat-${stat.label.toLowerCase()}`}
            >
              <div
                className="h-10 w-10 rounded-full flex items-center justify-center"
                style={{
                  background:
                    i === 0
                      ? "oklch(0.55 0.22 25 / 0.15)"
                      : "oklch(0.45 0.16 260 / 0.15)",
                }}
              >
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              {isLoading ? (
                <Skeleton className="h-7 w-10" />
              ) : (
                <span className="font-display text-2xl text-foreground">
                  {stat.value}
                </span>
              )}
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Preferences & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-2xl border border-border bg-card overflow-hidden"
          style={{ boxShadow: "0 0 0 1px oklch(0.72 0.18 70 / 0.08)" }}
        >
          {/* Theme row */}
          <div
            className="flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-smooth cursor-default"
            data-ocid="row-theme"
          >
            <div className="flex items-center gap-3">
              <div
                className="h-8 w-8 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.72 0.18 70 / 0.12)" }}
              >
                <Star className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Appearance
                </p>
                <p className="text-xs text-muted-foreground">
                  Toggle light / dark mode
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>

          <Separator />

          {/* Logout row */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-destructive/8 transition-smooth group"
            data-ocid="btn-logout"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-destructive/10">
                <LogOut className="h-4 w-4 text-destructive" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-destructive">Sign Out</p>
                <p className="text-xs text-muted-foreground">
                  Clear session and return to login
                </p>
              </div>
            </div>
            <LogOut className="h-4 w-4 text-destructive/50 group-hover:text-destructive transition-smooth" />
          </button>
        </motion.div>

        {/* App branding footer text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-xs text-muted-foreground pb-4"
        >
          Aks-e-Bilkees · Your spiritual sanctuary
        </motion.p>
      </div>
    </div>
  );
}
