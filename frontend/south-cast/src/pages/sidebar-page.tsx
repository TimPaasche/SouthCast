import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTranslation } from "@/lib/i18n"

export function SidebarPage() {
  const { t } = useTranslation()

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("sidebar_page_title")}</h1>
        <SidebarTrigger />
      </div>

      <div className="mt-6">
        <p>{t("sidebar_demo")}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Use the toggle button to collapse or expand the sidebar. On mobile
          the sidebar becomes a sheet.
        </p>

        <div className="mt-6 max-w-lg">
          <Input placeholder={t("type_something")} />
        </div>

        <div className="mt-6">
          <Button variant="ghost">{t("new_project")}</Button>
        </div>
      </div>
    </div>
  )
}

export default SidebarPage
