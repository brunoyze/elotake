import { redirect } from "next/navigation";
import { Pricing } from "@/components/Pricing";
import { planById } from "@/lib/plans";
import { currentUser, LOCAL_USER } from "@/lib/server/auth";
import { sessionClient } from "@/lib/supabase/server";
import { PasswordForm } from "./PasswordForm";

export const dynamic = "force-dynamic";

/** Primeiro dia do mês corrente no fuso de São Paulo (AAAA-MM-01). */
function currentMonth() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit" })
    .formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("year")}-${get("month")}-01`;
}

export default async function ContaPage() {
  const user = await currentUser();
  if (!user) redirect("/entrar?next=/conta");
  if (user.id === LOCAL_USER.id) {
    return <p className="text-muted">No modo local não há conta: o app roda sem login.</p>;
  }

  const supabase = await sessionClient();
  const [{ data: perfil }, { data: consumo }] = await Promise.all([
    supabase.from("usuarios").select("nome, plano").eq("id", user.id).maybeSingle(),
    supabase.from("consumo_mensal").select("minutos").eq("user_id", user.id).eq("mes", currentMonth()).maybeSingle(),
  ]);
  const plan = planById(perfil?.plano ?? "gratis");
  const used = Number(consumo?.minutos ?? 0);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Minha conta</h1>
        <p className="mt-1 text-muted">
          {perfil?.nome ? `${perfil.nome} · ` : ""}
          {user.email}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-panel p-6">
          <p className="text-sm text-muted">Plano atual</p>
          <p className="mt-1 text-2xl font-semibold">{plan.nome}</p>
          <p className="mt-4 text-sm text-muted">Minutos editados este mês</p>
          <p className="mt-1 text-2xl font-semibold">
            {used.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
            {plan.minutos && <span className="text-base font-normal text-muted"> de {plan.minutos} min</span>}
          </p>
          {plan.minutos && (
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-rec" style={{ width: `${Math.min(100, (used / plan.minutos) * 100)}%` }} />
            </div>
          )}
        </div>
        <PasswordForm />
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Mudar de plano</h2>
          <p className="text-sm text-muted">O pagamento online entra em breve. Durante o teste, todas as contas usam o app à vontade.</p>
        </div>
        <Pricing current={plan.id} />
      </section>
    </div>
  );
}
