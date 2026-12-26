import { SignInButton } from "@clerk/clerk-react"
import { Quote, Search, Tags } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Search,
    title: "Busca instantânea",
    text: "Ache qualquer palavra, tradução ou tag enquanto digita.",
  },
  {
    icon: Quote,
    title: "Foco no contexto",
    text: "Guarde a frase em que você viu a palavra, não só a tradução.",
  },
  {
    icon: Tags,
    title: "Do seu jeito",
    text: "Organize com tags e acompanhe o que você já dominou.",
  },
]

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09A6.97 6.97 0 0 1 5.47 12c0-.72.13-1.43.37-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
        fill="#EA4335"
      />
    </svg>
  )
}

export function LoginScreen() {
  return (
    <section className="flex w-full max-w-2xl flex-1 flex-col justify-center gap-14 pb-16">
      <div className="flex flex-col items-start gap-6">
        <Badge variant="secondary" className="font-normal">
          Dicionário pessoal de inglês
        </Badge>
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Aprenda cada palavra no contexto em que você a encontrou.
        </h2>
        <p className="max-w-xl text-lg text-pretty text-muted-foreground">
          Anote termos novos em segundos, junto com a frase de exemplo, e consulte tudo depois
          como um Google do seu próprio vocabulário.
        </p>
        <div className="flex flex-col gap-2">
          <SignInButton mode="modal">
            <Button size="lg" className="gap-3">
              <GoogleIcon />
              Entrar com Google
            </Button>
          </SignInButton>
          <p className="text-xs text-muted-foreground">
            Cada pessoa vê apenas o próprio dicionário.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Exemplo de como fica uma palavra
        </p>
        <div className="rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-base font-semibold">serendipity</span>
            <span className="text-sm text-muted-foreground">acaso feliz</span>
          </div>
          <p className="mt-2 border-l-2 pl-3 text-sm text-muted-foreground italic">
            Finding that little bookstore was pure serendipity.
          </p>
          <div className="mt-3 flex gap-1">
            <Badge variant="outline" className="font-normal">
              livros
            </Badge>
          </div>
        </div>
      </div>

      <ul className="grid gap-6 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg border bg-muted">
              <Icon className="size-4" />
            </div>
            <p className="text-sm font-medium">{title}</p>
            <p className="text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}