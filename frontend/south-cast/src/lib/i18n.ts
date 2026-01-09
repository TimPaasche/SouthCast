import { usePreferences } from "@/context/preferences"

type Translations = Record<string, string>

const EN: Translations = {
  preferences: "Preferences",
  theme: "Theme",
  language: "Language",
  light: "Light",
  dark: "Dark",
  toggle: "Toggle",
  english: "English",
  deutsch: "Deutsch",
  sidebar_page_title: "Sidebar page",
  sidebar_demo: "This is a simple page demonstrating the Sidebar component.",
  header_toggle: "Toggle sidebar",
  header_toggle_theme: "Toggle theme",
  home: "Home",
  preferences_short: "Preferences",
  settings: "Settings",
  search_placeholder: "Search...",
  new_project: "New Project",
  type_something: "Type something...",
  servers: "Servers",
  private_messages: "Private Messages",
  friends: "Friends",
  status_online: "Online",
  status_away: "Away",
  status_busy: "Busy",
  status_offline: "Offline",
  workspace: "Workspace",
  active: "Active",
}

const DE: Translations = {
  preferences: "Einstellungen",
  theme: "Design",
  language: "Sprache",
  light: "Hell",
  dark: "Dunkel",
  toggle: "Umschalten",
  english: "Englisch",
  deutsch: "Deutsch",
  sidebar_page_title: "Seitenleiste",
  sidebar_demo: "Dies ist eine einfache Seite, die die Seitenleiste zeigt.",
  header_toggle: "Seitenleiste umschalten",
  header_toggle_theme: "Design umschalten",
  home: "Start",
  preferences_short: "Einstellungen",
  settings: "Einstellungen",
  search_placeholder: "Suchen...",
  new_project: "Neues Projekt",
  type_something: "Gib etwas ein...",
  servers: "Server",
  private_messages: "Private Nachrichten",
  friends: "Freunde",
  status_online: "Online",
  status_away: "Abwesend",
  status_busy: "Beschäftigt",
  status_offline: "Offline",
  workspace: "Arbeitsbereich",
  active: "Aktiv",
}

const TRANSLATIONS: Record<string, Translations> = {
  en: EN,
  de: DE,
}

export function useTranslation() {
  const { language } = usePreferences()
  const lang = language ?? "en"

  function t(key: string) {
    const table = TRANSLATIONS[lang] ?? TRANSLATIONS.en
    return table[key] ?? key
  }

  return { t, language: lang }
}

export default useTranslation
