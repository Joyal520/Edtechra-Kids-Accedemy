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

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffsetX, setCropOffsetX] = useState(0);
  const [cropOffsetY, setCropOffsetY] = useState(0);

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
    <div className="min-h-screen bg-[#F1F7FF]">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-[#1261C9]/10 px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#1261C9] uppercase">
            Account & Preferences
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#092B67] sm:text-4xl">
            Settings
          </h1>
          <p className="mt-1 text-sm font-medium text-[#4A6082]">
            Personalize your learning identity, avatar, and account settings.
          </p>
        </div>

        {/* Dedicated My Profile Section */}
        <section
          id="my-profile"
          ref={profileSectionRef}
          className="storybook-shadow scroll-mt-24 rounded-[32px] border border-[#1261C9]/15 bg-white p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EEF8] pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F1FF]">
                <User className="h-5 w-5 text-[#1261C9]" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#092B67]">My Profile</h2>
                <p className="text-xs font-semibold text-[#5A6E8C]">
                  Your name and avatar appear in the navigation bar and dashboard.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16B9E8]/15 px-3 py-1 text-xs font-extrabold text-[#092B67]">
              <Cloud className="h-3.5 w-3.5 text-[#1261C9]" />
              <span>{firebaseUser ? 'Cloud Sync Active' : 'Saved Locally'}</span>
            </span>
          </div>

          {errorMsg && (
            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="mb-5 flex items-center gap-2 rounded-2xl border border-[#16B9E8]/40 bg-[#E6F7FF] px-4 py-3 text-sm font-bold text-[#092B67]">
              <Check className="h-4 w-4 shrink-0 text-[#1261C9]" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-8">
            {/* A. Profile Name + Current Preview */}
            <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#FFC629] bg-[#F1F7FF] shadow-md sm:mx-0">
                <img
                  src={selectedAvatar}
                  alt="Selected profile avatar preview"
                  className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-1.5'}`}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="profile-display-name"
                  className="block text-sm font-extrabold text-[#092B67]"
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
                  className="w-full rounded-2xl border-2 border-[#1261C9]/15 bg-[#F1F7FF] px-4 py-3 font-semibold text-[#092B67] outline-none focus:border-[#168FE5]"
                />
                <p className="text-xs font-medium text-[#5A6E8C]">
                  Currently shown as <strong className="text-[#092B67]">{displayName}</strong>
                  {activeStudent ? ' (Active Student Profile)' : ''}.
                </p>
              </div>
            </div>

            {/* C. Upload Profile Photograph */}
            <div className="rounded-3xl border-2 border-dashed border-[#168FE5]/35 bg-[#F1F7FF]/75 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Camera className="h-5 w-5 text-[#1261C9]" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#092B67]">
                      Upload Personal Photo
                    </h3>
                    <p className="text-xs font-semibold text-[#5A6E8C]">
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
                    className="btn-liquid-primary btn-liquid-sm"
                  >
                    <ImagePlus className="h-4 w-4" />
                    <span>{avatarIsPhoto ? 'Replace Photo' : 'Upload Photo'}</span>
                  </button>
                  {(avatarIsPhoto || rawImageSrc) && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="btn-liquid-outline btn-liquid-sm !border-red-200 !text-red-600 hover:!bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>

              {rawImageSrc && (
                <div className="mt-5 grid gap-5 rounded-2xl border border-[#1261C9]/15 bg-white p-4 sm:grid-cols-[auto_1fr] sm:items-center">
                  <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-[#FFC629] bg-[#F1F7FF] shadow-inner">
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
                      <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#092B67]">
                        <ZoomIn className="h-3.5 w-3.5 text-[#1261C9]" />
                        Zoom ({cropZoom.toFixed(1)}×)
                      </label>
                      <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.05}
                        value={cropZoom}
                        onChange={(e) => setCropZoom(Number(e.target.value))}
                        className="w-full accent-[#1261C9]"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#5A6E8C]">
                          Horizontal Position
                        </label>
                        <input
                          type="range"
                          min={-80}
                          max={80}
                          step={2}
                          value={cropOffsetX}
                          onChange={(e) => setCropOffsetX(Number(e.target.value))}
                          className="w-full accent-[#168FE5]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#5A6E8C]">
                          Vertical Position
                        </label>
                        <input
                          type="range"
                          min={-80}
                          max={80}
                          step={2}
                          value={cropOffsetY}
                          onChange={(e) => setCropOffsetY(Number(e.target.value))}
                          className="w-full accent-[#168FE5]"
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
                        className="btn-liquid-primary btn-liquid-sm"
                      >
                        Use Cropped Photo
                      </button>
                      <button
                        type="button"
                        onClick={() => setRawImageSrc(null)}
                        className="btn-liquid-secondary btn-liquid-sm"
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
                <h3 className="font-display text-lg font-extrabold text-[#092B67]">
                  Or Choose an Illustrated Avatar
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {AVATAR_TABS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAvatarTab(t.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
                        avatarTab === t.id
                          ? 'bg-[#1261C9] text-white shadow-xs'
                          : 'bg-[#F1F7FF] text-[#092B67]/80 hover:bg-[#E6F1FF]'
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
                          ? 'border-[#1261C9] bg-[#E6F1FF] shadow-md ring-2 ring-[#FFC629]'
                          : 'border-[#1261C9]/12 bg-[#F1F7FF]/60 hover:border-[#168FE5]/50'
                      }`}
                    >
                      {active && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFC629] text-[#092B67] shadow-sm">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}
                      <div className="h-14 w-14 overflow-hidden rounded-full bg-white p-1 shadow-sm">
                        <img
                          src={avatar.url}
                          alt={avatar.label}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="mt-1.5 text-[11px] font-bold text-[#092B67]">
                        {avatar.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E6EEF8] pt-5">
              <button
                type="submit"
                disabled={saving}
                className="btn-liquid-primary px-8 py-3"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Account Management Card */}
        <section className="storybook-card-shadow mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-[#1261C9]/15 bg-white p-6">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#092B67]">
              Account & Family Access
            </h2>
            <p className="text-sm font-medium text-[#5A6E8C]">
              {firebaseUser
                ? `Signed in as ${firebaseUser.email || displayName}${profile?.role ? ` (${profile.role})` : ''}.`
                : 'Sign in with a parent or teacher account to sync profiles across devices.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenAccount}
              className="btn-liquid-primary btn-liquid-sm"
            >
              <LogIn className="h-4 w-4" />
              <span>{firebaseUser ? 'Open Account Portal' : 'Sign In / Register'}</span>
            </button>
            {firebaseUser && (
              <button
                type="button"
                onClick={logout}
                className="btn-liquid-secondary btn-liquid-sm"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
