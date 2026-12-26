export function SiteFooter() {
  return (
    <footer className="mt-auto w-full max-w-2xl border-t pt-6 text-sm text-muted-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>
          Feito por{" "}
          <a
            href="https://github.com/KennedyRamos"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Dev Kennedy Ramos
          </a>
        </p>
        <p>incontext · {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}