import { useCallback, useState } from "react"

export function useSpeech() {
  const isSupported = typeof window !== "undefined" && "speechSynthesis" in window
  const [isSpeaking, setIsSpeaking] = useState(false)

  const speak = useCallback(
    (text: string) => {
      if (!isSupported) {
        return
      }

      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "en-US"
      utterance.rate = 0.9
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      window.speechSynthesis.speak(utterance)
    },
    [isSupported],
  )

  return { speak, isSpeaking, isSupported }
}