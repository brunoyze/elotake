"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard, callbackUrl, inputClass } from "@/components/AuthForm";
import { Button, ErrorNote, Spinner } from "@/components/ui";
import { browserClient } from "@/lib/supabase/browser";

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await browserClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: callbackUrl("/conta?senha=nova"),
    });
    setLoading(false);
    if (error) setError("Não consegui enviar o e-mail. Tente de novo em instantes.");
    else setSent(true);
  }

  if (sent) {
    return (
      <AuthCard
        title="Confira seu e-mail"
        hint="Se existir uma conta com esse e-mail, mandamos um link para criar uma senha nova."
      />
    );
  }

  return (
    <AuthCard title="Recuperar senha" hint="Mandamos um link para você criar uma senha nova.">
      <form onSubmit={submit} className="space-y-3">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          autoFocus
          autoComplete="email"
          placeholder="seu@email.com"
          className={inputClass}
        />
        <ErrorNote message={error} />
        <Button type="submit" disabled={!email || loading} className="w-full">
          {loading && <Spinner />} Enviar link
        </Button>
      </form>
      <Link href="/entrar" className="block text-center text-sm text-muted hover:text-fg">
        Voltar para o login
      </Link>
    </AuthCard>
  );
}
