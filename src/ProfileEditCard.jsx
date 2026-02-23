import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Camera, ChevronDown, Link2, ShieldCheck, User } from 'lucide-react'

const MAX_BIO_LENGTH = 150

const THEME_LABELS = {
  creator: 'CREATOR',
  business: 'BUSINESS',
  personal: 'PERSONAL',
}

const THEME_GRADIENTS = {
  creator: 'from-amber-400 via-pink-500 to-purple-600',
  business: 'from-sky-500 via-indigo-500 to-purple-600',
  personal: 'from-slate-700 via-slate-800 to-neutral-900',
}

export default function ProfileEditCard() {
  const [avatarUrl, setAvatarUrl] = useState(null)
  const [username, setUsername] = useState('@yourhandle')
  const [displayName, setDisplayName] = useState('Your Name')
  const [bio, setBio] = useState('')
  const [verified, setVerified] = useState(false)
  const [theme, setTheme] = useState('creator')
  const [showQr, setShowQr] = useState(false)

  const handle = username.startsWith('@') ? username.slice(1) : username
  const profileUrl = `https://linktr.ee/${handle || 'yourhandle'}`

  const bioCount = bio.length

  function onAvatarChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setAvatarUrl(url)
  }

  function onUsernameChange(event) {
    const value = event.target.value.replace(/^@?/, '')
    setUsername(`@${value}`)
  }

  function onBioChange(event) {
    setBio(event.target.value.slice(0, MAX_BIO_LENGTH))
  }

  function themeButtonClass(key) {
    const base = 'btn btn-sm flex-1 rounded-full'
    return key === theme
      ? `${base} btn-primary text-primary-content`
      : `${base} btn-ghost`
  }

  const gradient = THEME_GRADIENTS[theme]
  const themeLabel = THEME_LABELS[theme]

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-2">
        {/* LEFT: edit form card (DaisyUI card, form-control, input, textarea, toggle, stats, btn, join) */}
        <div className="card bg-base-100 shadow-xl border border-base-300">
          <div className="card-body space-y-6">
            <h2 className="card-title text-base">Profile details</h2>

            {/* avatar (DaisyUI avatar) */}
            <div className="flex justify-center">
              <label className="cursor-pointer text-center">
                <div className="avatar">
                  <div className="w-24 rounded-full ring ring-base-300 ring-offset-base-100 ring-offset-4 relative overflow-hidden">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-base-200">
                        <User className="h-10 w-10 text-base-content/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={onAvatarChange}
                  className="hidden"
                />
                <div className="mt-2 text-xs text-base-content/60">
                  Click to upload photo
                </div>
              </label>
            </div>

            {/* username */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Username</span>
              </label>
              <label className="input input-bordered flex items-center gap-2">
                <span className="text-base-content/60">@</span>
                <input
                  type="text"
                  className="grow"
                  value={handle}
                  onChange={onUsernameChange}
                  placeholder="yourhandle"
                />
              </label>
            </div>

            {/* display name */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Display name</span>
              </label>
              <input
                type="text"
                className="input input-bordered"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Your Name"
              />
            </div>

            {/* bio */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Bio</span>
                <span className="label-text-alt text-xs">
                  {bioCount}/{MAX_BIO_LENGTH}
                </span>
              </label>
              <textarea
                rows={3}
                className="textarea textarea-bordered resize-none"
                value={bio}
                onChange={onBioChange}
                placeholder="Tell the world about yourself..."
              />
            </div>

            {/* verified toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-base-300 bg-base-200 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Verified badge</span>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={verified}
                onChange={(event) => setVerified(event.target.checked)}
              />
            </div>

            {/* stats (DaisyUI stats) */}
            <div className="stats stats-horizontal w-full border border-base-300 bg-base-200">
              <div className="stat place-items-center py-3">
                <div className="stat-title text-xs">Posts</div>
                <div className="stat-value text-lg">256</div>
              </div>
              <div className="stat place-items-center py-3">
                <div className="stat-title text-xs">Followers</div>
                <div className="stat-value text-lg">1,024</div>
              </div>
              <div className="stat place-items-center py-3">
                <div className="stat-title text-xs">Following</div>
                <div className="stat-value text-lg">512</div>
              </div>
            </div>

            {/* theme preset (DaisyUI join + btn) */}
            <div className="space-y-2">
              <div className="text-sm font-medium">Theme preset</div>
              <div className="join w-full rounded-full border border-base-300 bg-base-200 p-1">
                <button
                  type="button"
                  onClick={() => setTheme('creator')}
                  className={themeButtonClass('creator')}
                >
                  Creator
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('business')}
                  className={themeButtonClass('business')}
                >
                  Business
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('personal')}
                  className={themeButtonClass('personal')}
                >
                  Personal
                </button>
              </div>
            </div>

            {/* actions (DaisyUI btn) */}
            <div className="flex gap-3">
              <button type="button" className="btn btn-primary flex-1 rounded-2xl">
                Download
              </button>
              <button type="button" className="btn btn-outline flex-1 rounded-2xl">
                Copy link
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: live preview card (DaisyUI card, avatar, badge, btn) */}
        <div className="space-y-4">
          <div className="card shadow-xl overflow-hidden">
            <div className={`p-6 pb-4 text-white bg-linear-to-br ${gradient}`}>
              {/* top avatar */}
              <div className="flex justify-center">
                <div className="avatar">
                  <div className="w-14 rounded-full ring ring-white/40 ring-offset-2 ring-offset-transparent bg-white/20 overflow-hidden">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <User className="h-6 w-6 text-white/80" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* handle + verified badge */}
              <div className="mt-3 text-center">
                <div className="inline-flex items-center gap-2">
                  <div className="text-xl font-semibold">
                    {handle || 'yourhandle'}
                  </div>
                  {verified && (
                    <span className="badge badge-sm border-0 bg-white/25 text-white">
                      Verified
                    </span>
                  )}
                </div>
              </div>

              {/* stats under handle */}
              <div className="mt-4 grid grid-cols-3 text-center gap-3 text-sm">
                <div>
                  <div className="font-semibold leading-5">256</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/80">
                    Posts
                  </div>
                </div>
                <div>
                  <div className="font-semibold leading-5">1,024</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/80">
                    Followers
                  </div>
                </div>
                <div>
                  <div className="font-semibold leading-5">512</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/80">
                    Following
                  </div>
                </div>
              </div>

              {/* name + role + link */}
              <div className="mt-5 space-y-1">
                <div className="text-sm font-semibold">{displayName}</div>
                <div className="text-xs font-bold tracking-widest text-white/80">
                  {themeLabel}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <Link2 className="h-4 w-4" />
                  <span className="truncate">
                    {profileUrl.replace(/^https?:\/\//, '')}
                  </span>
                </div>
              </div>

              {/* follow/message buttons */}
              <div className="mt-4 grid grid-cols-[1fr_1fr_auto] gap-3 items-center">
                <button
                  type="button"
                  className="btn btn-sm rounded-full border-0 bg-white/25 text-white hover:bg-white/30"
                >
                  Follow
                </button>
                <button
                  type="button"
                  className="btn btn-sm rounded-full border-0 bg-white/25 text-white hover:bg-white/30"
                >
                  Message
                </button>
                <button
                  type="button"
                  className="btn btn-circle btn-ghost text-white hover:bg-white/20"
                >
                  <ChevronDown className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* simple grid content */}
            <div className="bg-base-100 p-4">
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    // simple placeholder tiles
                    // (not important for logic, just for layout)
                    key={index}
                    className="aspect-square rounded-xl bg-base-200"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* QR code toggle (DaisyUI btn + card) */}
          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              className="btn btn-outline rounded-full"
              onClick={() => setShowQr((value) => !value)}
            >
              {showQr ? 'Hide QR code' : 'Show QR code'}
            </button>

            {showQr && (
              <div className="card bg-base-100 border border-base-300 shadow">
                <div className="card-body items-center gap-3">
                  <div className="text-sm font-medium">Scan to open</div>
                  <div className="rounded-xl bg-white p-3">
                    <QRCodeSVG value={profileUrl} size={160} />
                  </div>
                  <div className="text-xs text-base-content/60 break-all text-center">
                    {profileUrl}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
