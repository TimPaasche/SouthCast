import React from "react"
import SidebarPage from "@/pages/sidebar-page"
import PreferencesPage from "@/pages/preferences-page"
import { PreferencesProvider } from "@/context/preferences"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarSeparator,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { useTranslation } from "@/lib/i18n"
import UserBox from "@/components/ui/user-box"

// Simple router-like state to switch between pages in this sandboxed app.
export default function MainLayout() {
  const [route, setRoute] = React.useState<"home" | "preferences">("home")
  return (
    <PreferencesProvider>
      <div data-theme className="min-h-screen">
        <LayoutShell route={route} setRoute={setRoute} />
      </div>
    </PreferencesProvider>
  )
}

function LayoutShell({ route, setRoute }: { route: "home" | "preferences"; setRoute: React.Dispatch<React.SetStateAction<"home" | "preferences">> }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [sidebarView, setSidebarView] = React.useState<"servers" | "pm" | "friends">("servers")
  const { t } = useTranslation()

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
      {/* Make the container relative so the edge buttons can be absolutely positioned */}
      <div className="flex h-screen w-full relative">
        {/* Sidebar (when open) */}
        {sidebarOpen ? (
          <div className="relative">
            <Sidebar side="left" variant="sidebar" collapsible="icon">
              <SidebarHeader>
                {/* Toggle bar: Icons for Servers / PM / Friends */}
                <div className="flex gap-2 p-2 w-full">
                  <button
                    aria-label={t("servers")}
                    className={"flex-1 flex items-center justify-center px-3 py-2  text-sm " + (sidebarView === "servers" ? "bg-primary text-primary-foreground" : "bg-transparent")}
                    onClick={() => setSidebarView("servers")}
                  >
                    {/* server stack icon */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="4" width="18" height="4" rx="1" />
                      <rect x="3" y="10" width="18" height="4" rx="1" />
                      <rect x="3" y="16" width="18" height="4" rx="1" />
                    </svg>
                  </button>
                  <button
                    aria-label={t("private_messages")}
                    className={"flex-1 flex items-center justify-center px-3 py-2 rounde text-sm " + (sidebarView === "pm" ? "bg-primary text-primary-foreground" : "bg-transparent")}
                    onClick={() => setSidebarView("pm")}
                  >
                    {/* chat bubble icon */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                  <button
                    aria-label={t("friends")}
                    className={"flex-1 flex items-center justify-center px-3 py-2  text-sm " + (sidebarView === "friends" ? "bg-primary text-primary-foreground" : "bg-transparent")}
                    onClick={() => setSidebarView("friends")}
                  >
                    {/* user group icon */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </button>
                </div>
              </SidebarHeader>

              <SidebarContent>
                {/* Move search input down here */}
                <div className="p-2">
                  <SidebarInput placeholder={t("search_placeholder")} />
                </div>

                <SidebarSeparator />

                {/* Render view-specific content */}
                {sidebarView === "servers" && (
                  <SidebarGroup>
                    <SidebarGroupLabel>{t("servers")}</SidebarGroupLabel>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton>Server One</SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton>Server Two</SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroup>
                )}

                {sidebarView === "pm" && (
                  <SidebarGroup>
                    <SidebarGroupLabel>{t("private_messages")}</SidebarGroupLabel>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton>Jane</SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton>John</SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroup>
                )}

                {sidebarView === "friends" && (
                  <SidebarGroup>
                    <SidebarGroupLabel>{t("friends")}</SidebarGroupLabel>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton>Alex</SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton>Sam</SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroup>
                )}
              </SidebarContent>

              <SidebarFooter>
                {/* Move the full-width UserBox to the bottom of the footer */}
                <div className="w-full p-3">
                  <div className="w-full rounded-md border border-border bg-accent/5 p-3 text-sm">
                    <UserBox defaultName={"Guest"} onOpenPreferences={() => setRoute("preferences")} />
                  </div>
                </div>
               </SidebarFooter>
            </Sidebar>

            {/* small collapse button overlapping right edge of sidebar */}
            <button
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-3 -right-3.5 w-10 h-12 rounded-sm bg-background border border-border flex items-center justify-center shadow-sm"
            >
              <svg className="w-18 h-18 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15 6l-6 6 6 6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        ) : (
          /* collapsed state: show small expand button on the left edge */
          <button
            aria-label="Expand sidebar"
            title="Expand sidebar"
            onClick={() => setSidebarOpen(true)}
            className="absolute -left-3.5 top-3 w-8 h-12 rounded-sm bg-background border border-border flex items-center justify-center shadow-sm"
          >
            <svg className="w-18 h-18 rotate-180" viewBox="0 0 48 24" fill="none" stroke="currentColor">
              <path d="M15 6l-6 6 6 6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        <div className="flex-1 flex flex-col">
          <main className="flex-1 overflow-auto p-6">
            {route === "home" ? <SidebarPage /> : null}
            {route === "preferences" ? <PreferencesPage /> : null}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
