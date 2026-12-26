import { Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSpeech } from "@/hooks/use-speech"

interface SpeakButtonProps {
  text: string
}

export function SpeakButton({ text }: SpeakButtonProps) {
  const { speak, isSpeaking, isSupported } = useSpeech()

  if (!isSupported) {
    return null
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-7 shrink-0 text-muted-foreground"
      onClick={() => speak(text)}
      aria-label={`Ouvir a pronúncia de ${text}`}
      title="Ouvir pronúncia"
    >
      <Volume2 className={isSpeaking ? "text-primary" : undefined} />
    </Button>
  )
}