import { type Language } from "@/context/preferences"
import { usePreferences } from "@/context/preferences"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/lib/i18n"

export default function PreferencesPage() {
  const { theme, setTheme, toggleTheme, language, setLanguage } = usePreferences()
  const { t } = useTranslation()

  return (
    <div>
      <h2 className="text-xl font-semibold">{t("preferences")}</h2>

      <section className="mt-4">
        <h3 className="font-medium">{t("theme")}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Button variant={theme === "light" ? "default" : "ghost"} onClick={() => setTheme("light")}>
            {t("light")}
          </Button>
          <Button variant={theme === "dark" ? "default" : "ghost"} onClick={() => setTheme("dark")}>
            {t("dark")}
          </Button>
          <Button variant="outline" onClick={() => toggleTheme()}>
            {t("toggle")}
          </Button>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="font-medium">{t("language")}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Button variant={language === "en" ? "default" : "ghost"} onClick={() => setLanguage("en" as Language)}>
            {t("english")}
          </Button>
          <Button variant={language === "de" ? "default" : "ghost"} onClick={() => setLanguage("de" as Language)}>
            {t("deutsch")}
          </Button>
        </div>
      </section>
    </div>
  )
}
