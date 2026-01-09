import * as React from "react"
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select"
import { useTranslation } from "@/lib/i18n"

export type UserStatus = "online" | "away" | "busy" | "offline"

function statusColor(status: UserStatus) {
  switch (status) {
    case "online":
      return "bg-green-500"
    case "away":
      return "bg-yellow-400"
    case "busy":
      return "bg-red-500"
    case "offline":
      return "bg-gray-400"
  }
}

export function UserBox({ defaultName = "Guest", onOpenPreferences }: { defaultName?: string; onOpenPreferences?: () => void }) {
  const { t } = useTranslation()
  const [status, setStatus] = React.useState<UserStatus>(() => {
    try {
      const v = localStorage.getItem("user_status") as UserStatus | null
      return (v as UserStatus) ?? "online"
    } catch {
      void 0
      return "online"
    }
  })

  React.useEffect(() => {
    try {
      localStorage.setItem("user_status", status)
    } catch {
      void 0
    }
  }, [status])

  const [menuOpen, setMenuOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const menuRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node
      if (menuOpen) {
        if (containerRef.current && containerRef.current.contains(target)) return
        if (menuRef.current && menuRef.current.contains(target)) return
        setMenuOpen(false)
      }
    }

    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false)
    }

    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("keydown", onEsc)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("keydown", onEsc)
    }
  }, [menuOpen])

  function openMenuAtEvent(e: React.MouseEvent) {
    // prevent opening when clicking the Select trigger
    const el = e.target as HTMLElement | null
    if (el && el.closest('[data-slot="select-trigger"]')) return
    e.preventDefault()
    setMenuOpen((s) => !s)
  }

  function onContextMenu(e: React.MouseEvent) {
    e.preventDefault()
    setMenuOpen(true)
  }

  return (
    <div ref={containerRef} className="w-full flex items-center gap-3 relative" onClick={openMenuAtEvent} onContextMenu={onContextMenu} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setMenuOpen((s) => !s) }}>
      {/* Avatar: fixed size, truly round, no shrink, subtle hover scale */}
      <div className="shrink-0 w-10 h-10 min-w-10 min-h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-sm font-medium overflow-hidden ring-0 transition-transform duration-150 hover:scale-105">
        U
      </div>

      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{defaultName}</div>
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          {/* fixed-size status dot without border */}
          <span className={`shrink-0 inline-block w-3 h-3 rounded-full ${statusColor(status)}`} aria-hidden="true" />

          {/* Status select trigger fixed size and hover effect */}
          <Select defaultValue={status} onValueChange={(v) => setStatus(v as UserStatus)}>
            <SelectTrigger
              size="sm"
              className="w-28 h-8 flex items-center px-2 rounded-md text-xs transition-colors bg-transparent hover:bg-accent/5 text-left truncate shrink-0"
            >
              {t(`status_${status}`)}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="online">{t("status_online")}</SelectItem>
              <SelectItem value="away">{t("status_away")}</SelectItem>
              <SelectItem value="busy">{t("status_busy")}</SelectItem>
              <SelectItem value="offline">{t("status_offline")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Context menu: appears when user-box is clicked or right-clicked */}
      {menuOpen ? (
        <div ref={menuRef} className="absolute right-0 bottom-full mb-2 w-40 rounded-md bg-popover border border-border shadow-md z-50">
          <div className="flex flex-col py-1">
            <button
              className="w-full text-left px-3 py-2 text-sm hover:bg-accent/5"
              onClick={() => { setMenuOpen(false); onOpenPreferences?.() }}
            >
              {t("preferences")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default UserBox
