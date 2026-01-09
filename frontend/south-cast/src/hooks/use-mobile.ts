import { useEffect, useState } from "react"

// Simple hook to detect mobile by window width. Adjust breakpoint as needed.
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth < breakpoint)
    }

    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [breakpoint])

  return isMobile
}

export default useIsMobile

