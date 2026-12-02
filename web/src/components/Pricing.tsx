import Link from "next/link";
import { type PlanId, PLANS } from "@/lib/plans";

const cx = (...classes: (string | false)[]) => classes.filter(Boolean).join(" ");

/** Sem `current`, cada plano leva para `ctaHref`; com `current`, marca o plano da pessoa. */
export function Pricing({ ctaHref = "/cadastro", current }: { ctaHref?: string; current?: PlanId }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((plan) => (
        <div
          key={plan.id}
          className={cx(
            "relative flex flex-col rounded-2xl border p-6",
            plan.destaque ? "border-rec bg-rec-soft" : "border-line bg-panel",
          )}
        >
          {plan.destaque && (
            <span className="absolute -top-3 left-6 rounded-full bg-rec px-2.5 py-0.5 text-xs font-medium text-white">
              Mais escolhido
            </span>
          )}
          <h3 className="text-lg font-semibold">{plan.nome}</h3>
          <p className="text-sm text-muted">{plan.para}</p>
          <p className="mt-5">
            <span className="text-4xl font-semibold tracking-tight">R$ {plan.preco}</span>
            <span className="text-muted">/mês</span>
          </p>
          <ul className="mt-5 flex-1 space-y-2 text-sm">
            {plan.inclui.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-rec">✓</span> {item}
              </li>
            ))}
          </ul>
          {current ? (
            <p className="mt-6 rounded-lg border border-line px-4 py-2.5 text-center text-sm text-muted">
              {plan.id === current ? "Seu plano" : "Pagamento em breve"}
            </p>
          ) : (
          <Link
            href={ctaHref}
            className={cx(
              "mt-6 rounded-lg px-4 py-2.5 text-center text-sm font-medium",
              plan.destaque ? "bg-rec text-white hover:brightness-110" : "border border-line bg-panel-2 hover:bg-line",
            )}
          >
            {plan.preco === 0 ? "Começar grátis" : "Começar"}
          </Link>
          )}
        </div>
      ))}
    </div>
  );
}
