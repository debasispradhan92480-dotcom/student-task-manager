import { useEffect, useState } from 'react'

function InstallApp() {
  const [installPrompt, setInstallPrompt] = useState(null)

  useEffect(() => {
    const handleBeforeInstall = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    const handleInstalled = () => {
      setInstallPrompt(null)
    }

    window.addEventListener(
      'beforeinstallprompt',
      handleBeforeInstall
    )

    window.addEventListener(
      'appinstalled',
      handleInstalled
    )

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstall
      )

      window.removeEventListener(
        'appinstalled',
        handleInstalled
      )
    }
  }, [])

  const installApp = async () => {
    if (!installPrompt) return

    try {
      await installPrompt.prompt()
      await installPrompt.userChoice
    } catch (error) {
      console.error('Installation failed:', error)
    } finally {
      setInstallPrompt(null)
    }
  }

  if (!installPrompt) return null

  return (
    <button
      type="button"
      className="install-app-btn"
      onClick={installApp}
    >
      📲 Install App
    </button>
  )
}

export default InstallApp