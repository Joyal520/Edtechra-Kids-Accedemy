import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Cloud,
  ImagePlus,
  Loader2,
  LogIn,
  LogOut,
  Trash2,
  User,
  ZoomIn,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import {
  ALLOWED_IMAGE_TYPES,
  AVATAR_CATALOG,
  DEFAULT_AVATAR_URL,
  MAX_AVATAR_FILE_BYTES,
  isCustomPhotoAvatar,
} from '../data/avatarCatalog';

interface SettingsViewProps {
  onOpenAccount: () => void;
  focusProfile?: boolean;
}

const AVATAR_TABS = [
  { id: 'all', label: 'All' },
  { id: 'characters', label: 'Characters' },
  { id: 'animals', label: 'Cute Animals' },
  { id: 'learning', label: 'Learning Friends' },
] as const;

type AvatarTabId = (typeof AVATAR_TABS)[number]['id'];

export function SettingsView({ onOpenAccount, focusProfile }: SettingsViewProps) {
  const { firebaseUser, profile, activeStudent, displayName, displayAvatar, saveMyProfile, logout } =
    useAuth();

  const [nameInput, setNameInput] = useState(displayName);
  const [selectedAvatar, setSelectedAvatar] = useState(displayAvatar);
  const [avatarTab, setAvatarTab] = useState<AvatarTabId>('all');

  // Upload & Crop state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffsetX, setCropOffsetX] = useState(0);
  const [cropOffsetY, setCropOffsetY] = useState(0);

  // Feedback state
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const profileSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setNameInput(displayName);
    setSelectedAvatar(displayAvatar);
  }, [displayName, displayAvatar]);

  useEffect(() => {
    if (focusProfile && profileSectionRef.current) {
      profileSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusProfile]);

  const filteredAvatars =
    avatarTab === 'all'
      ? AVATAR_CATALOG
      : AVATAR_CATALOG.filter((a) => a.category === avatarTab);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrorMsg('Please select a JPG, JPEG, PNG, or WEBP image file.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_AVATAR_FILE_BYTES) {
      setErrorMsg('Image is too large. Please choose a photo under 2 MB.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setRawImageSrc(String(reader.result));
      setCropZoom(1);
      setCropOffsetX(0);
      setCropOffsetY(0);
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected image. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const applyCroppedPhoto = async (): Promise<void> => {
    if (!rawImageSrc) return;
    setErrorMsg(null);

    const img = new Image();
    img.src = rawImageSrc;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Could not process image.'));
    });

    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported.');

    const baseScale = Math.max(size / img.width, size / img.height);
    const drawScale = baseScale * cropZoom;
    const drawW = img.width * drawScale;
    const drawH = img.height * drawScale;
    const dx = (size - drawW) / 2 + cropOffsetX;
    const dy = (size - drawH) / 2 + cropOffsetY;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, dx, dy, drawW, drawH);

    // Export compact JPEG (well under 200 KB Firestore limit)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    setSelectedAvatar(dataUrl);
    setRawImageSrc(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setSuccessMsg('Photo cropped! Click "Save Changes" to apply it everywhere.');
  };

  const handleRemovePhoto = () => {
    setRawImageSrc(null);
    setSelectedAvatar(DEFAULT_AVATAR_URL);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setSuccessMsg('Photo removed. Click "Save Changes" to update your profile.');
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanName = nameInput.trim();
    if (!cleanName) {
      setErrorMsg('Please enter a display name.');
      return;
    }

    if (cleanName.length > 80) {
      setErrorMsg('Display name must be 80 characters or fewer.');
      return;
    }

    setSaving(true);
    try {
      const result = await saveMyProfile({
        displayName: cleanName,
        avatar: selectedAvatar || DEFAULT_AVATAR_URL,
      });
      setSuccessMsg(
        result.syncedToCloud
          ? 'Profile saved and synced to your EdTechra account!'
          : 'Profile saved on this device! Sign in to sync across devices.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `Could not save to cloud: ${err.message}. Changes kept locally.`
          : 'Could not save profile changes.'
      );
    } finally {
      setSaving(false);
    }
  };

  const avatarIsPhoto = isCustomPhotoAvatar(selectedAvatar);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center rounded-full bg-[#EEF7FC] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#437596] uppercase">
          Account & Preferences
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
          Settings
        </h1>
        <p className="mt-1 text-sm font-medium text-[#6E5D57]">
          Personalize your learning identity, avatar, and account settings.
        </p>
      </div>

      {/* Dedicated My Profile Section */}
      <section
        id="my-profile"
        ref={profileSectionRef}
        className="storybook-shadow scroll-mt-24 rounded-[32px] border-2 border-[#EADBC8] bg-white p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EADBC8]/70 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4DB]">
              <User className="h-5 w-5 text-[#F28B55]" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">My Profile</h2>
              <p className="text-xs font-semibold text-[#6E5D57]">
                Your name and avatar appear in the navigation bar and dashboard.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF8F4] px-3 py-1 text-xs font-bold text-[#265147]">
            <Cloud className="h-3.5 w-3.5 text-[#4F988F]" />
            <span>{firebaseUser ? 'Cloud Sync Active' : 'Saved Locally'}</span>
          </span>
        </div>

        {errorMsg && (
          <div className="mb-5 rounded-2xl border border-[#E98779] bg-[#FDF1EF] px-4 py-3 text-sm font-bold text-[#8A3B31]">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-5 flex items-center gap-2 rounded-2xl border border-[#B9DED1] bg-[#EEF8F4] px-4 py-3 text-sm font-bold text-[#265147]">
            <Check className="h-4 w-4 shrink-0 text-[#4F988F]" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-8">
          {/* A. Profile Name + Current Preview */}
          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#FFD978] bg-[#FFF4DB] shadow-md sm:mx-0">
              <img
                src={selectedAvatar}
                alt="Selected profile avatar preview"
                className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-1.5'}`}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="profile-display-name"
                className="block text-sm font-extrabold text-[#3B2F2F]"
              >
                Display Name
              </label>
              <input
                id="profile-display-name"
                type="text"
                required
                maxLength={80}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your display name"
                className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold text-[#3B2F2F] outline-none focus:border-[#76BDB5]"
              />
              <p className="text-xs font-medium text-[#8C7B75]">
                Currently shown as <strong>{displayName}</strong>
                {activeStudent ? ' (Active Student Profile)' : ''}.
              </p>
            </div>
          </div>

          {/* C. Upload Profile Photograph */}
          <div className="rounded-3xl border-2 border-dashed border-[#B9DED1] bg-[#EEF8F4]/55 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <Camera className="h-5 w-5 text-[#4F988F]" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#3B2F2F]">
                    Upload Personal Photo
                  </h3>
                  <p className="text-xs font-semibold text-[#6E5D57]">
                    JPG, JPEG, PNG, or WEBP (max 2 MB). Crop before saving.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#76BDB5] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#5FA89F]"
                >
                  <ImagePlus className="h-4 w-4" />
                  <span>{avatarIsPhoto ? 'Replace Photo' : 'Upload Photo'}</span>
                </button>
                {(avatarIsPhoto || rawImageSrc) && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E98779] bg-white px-4 py-2 text-xs font-extrabold text-[#B54B3E] hover:bg-[#FDF1EF]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Crop & Zoom Editor */}
            {rawImageSrc && (
              <div className="mt-5 grid gap-5 rounded-2xl border border-[#EADBC8] bg-white p-4 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-[#FFD978] bg-[#FFF9EF] shadow-inner">
                  <img
                    src={rawImageSrc}
                    alt="Crop preview"
                    style={{
                      transform: `translate(${cropOffsetX}px, ${cropOffsetY}px) scale(${cropZoom})`,
                      transformOrigin: 'center center',
                    }}
                    className="h-full w-full object-cover select-none"
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#3B2F2F]">
                      <ZoomIn className="h-3.5 w-3.5 text-[#F28B55]" />
                      Zoom ({cropZoom.toFixed(1)}×)
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={0.05}
                      value={cropZoom}
                      onChange={(e) => setCropZoom(Number(e.target.value))}
                      className="w-full accent-[#F28B55]"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#6E5D57]">
                        Horizontal Position
                      </label>
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        step={2}
                        value={cropOffsetX}
                        onChange={(e) => setCropOffsetX(Number(e.target.value))}
                        className="w-full accent-[#76BDB5]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#6E5D57]">
                        Vertical Position
                      </label>
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        step={2}
                        value={cropOffsetY}
                        onChange={(e) => setCropOffsetY(Number(e.target.value))}
                        className="w-full accent-[#76BDB5]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        applyCroppedPhoto().catch((err) =>
                          setErrorMsg(err instanceof Error ? err.message : 'Crop failed.')
                        );
                      }}
                      className="cursor-pointer rounded-full bg-[#F28B55] px-5 py-2 text-xs font-extrabold text-white"
                    >
                      Use Cropped Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setRawImageSrc(null)}
                      className="cursor-pointer rounded-full border border-[#EADBC8] bg-[#FFF9EF] px-4 py-2 text-xs font-bold text-[#6E5D57]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* B. Predefined Avatar Collection */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#3B2F2F]">
                Or Choose an Illustrated Avatar
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {AVATAR_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setAvatarTab(t.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      avatarTab === t.id
                        ? 'bg-[#FFF4DB] text-[#3B2F2F] ring-2 ring-[#FFD978]'
                        : 'bg-[#FFF9EF] text-[#6E5D57] hover:bg-[#FFF4DB]/60'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
              {filteredAvatars.map((avatar) => {
                const active = selectedAvatar === avatar.url;
                return (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => {
                      setRawImageSrc(null);
                      setSelectedAvatar(avatar.url);
                      setSuccessMsg(null);
                    }}
                    className={`relative flex cursor-pointer flex-col items-center rounded-2xl border-2 p-2.5 transition-all hover:-translate-y-0.5 ${
                      active
                        ? 'border-[#F28B55] bg-[#FFF4DB] shadow-md'
                        : 'border-[#EADBC8]/80 bg-[#FFF9EF] hover:border-[#FFD978]'
                    }`}
                  >
                    {active && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#F28B55] text-white shadow-sm">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    <div className="h-14 w-14 overflow-hidden rounded-full bg-white p-1 shadow-sm">
                      <img
                        src={avatar.url}
                        alt={avatar.label}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="mt-1.5 text-[11px] font-bold text-[#3B2F2F]">
                      {avatar.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#EADBC8]/70 pt-5">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F28B55] px-7 py-3 font-display text-base font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#E07943] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Account Management Card */}
      <section className="storybook-card-shadow mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF4DB]/60 p-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[#3B2F2F]">Account & Family Access</h2>
          <p className="text-sm font-medium text-[#6E5D57]">
            {firebaseUser
              ? `Signed in as ${firebaseUser.email || displayName}${profile?.role ? ` (${profile.role})` : ''}.`
              : 'Sign in with a parent or teacher account to sync profiles across devices.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#76BDB5] px-5 py-2.5 text-sm font-bold text-white"
          >
            <LogIn className="h-4 w-4" />
            <span>{firebaseUser ? 'Open Account Portal' : 'Sign In / Register'}</span>
          </button>
          {firebaseUser && (
            <button
              type="button"
              onClick={logout}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-white px-5 py-2.5 text-sm font-bold text-[#3B2F2F]"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
