import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string; link?: string };

const answers: Record<string, Msg> = {
  "Découvrir les produits": {
    from: "bot",
    text: "COMEPSA est référencée pour la production de fromage de chèvre et de menthe. Pour connaître les références disponibles, contactez directement la coopérative.",
    link: "#produits",
  },
  "Trouver un point de vente": {
    from: "bot",
    text: "Les points de vente ne sont pas publiés sur ce site. Appelez le +212 661 234 092 pour connaître les disponibilités et les lieux de distribution.",
    link: "#contact",
  },
  "Je suis un professionnel": {
    from: "bot",
    text: "Distributeurs, épiceries, hôtels, restaurants et cafés : envoyez-nous votre demande de partenariat.",
    link: "#pro",
  },
  "Contacter COMEPSA": {
    from: "bot",
    text: "Vous pouvez joindre COMEPSA au +212 661 234 092 ou utiliser le formulaire de contact en bas de la page.",
    link: "#contact",
  },
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour ! Comment pouvons-nous vous aider ?" },
  ]);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="animate-fade-up mb-3 flex w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="font-display text-base font-semibold">COMEPSA</p>
              <p className="text-xs opacity-80">Assistant de la coopérative</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex max-h-72 flex-col gap-2 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "bot"
                    ? "max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3 py-2"
                    : "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-earth px-3 py-2 text-earth-foreground"
                }
              >
                {m.text}
                {m.link && (
                  <a href={m.link} onClick={() => setOpen(false)} className="mt-1 block font-semibold text-primary underline">
                    Voir la section →
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t p-3">
            {Object.keys(answers).map((q) => (
              <button
                key={q}
                onClick={() => setMsgs((m) => [...m, { from: "user", text: q }, answers[q] as Msg])}
                className="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Ouvrir l'assistant"
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
