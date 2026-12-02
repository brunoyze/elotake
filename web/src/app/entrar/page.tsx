"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AuthCard, inputClass, nextParam } from "@/components/AuthForm";
import { Button, ErrorNote, Spinner } from "@/components/ui";
import { browserClient } from "@/lib/supabase/browser";
import { supabaseEnabled } from "@/lib/supabase/config";

export default function EntrarPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("erro") === "link") {
      setError("Esse link expirou ou já foi usado. Tente de novo.");
    }
  }, []);

  if (!supabaseEnabled()) {
    return <AuthCard title="Modo local" hint="Sem Supabase configurado, o app roda sem login." />;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await browserClient().auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setError(
        error.code === "email_not_confirmed"
          ? "Confirme seu e-mail pelo link que enviamos antes de entrar."
          : "E-mail ou senha incorretos.",
      );
      setLoading(false);
      return;
    }
    window.location.href = nextParam() ?? "/projetos";
  }

  return (
    <AuthCard
      title="Entrar"
      hint={
        <>
          Ainda não tem conta?{" "}
          <Link href="/cadastro" className="text-fg underline underline-offset-4">
            Crie grátis
          </Link>
        </>
      }
    >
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
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          required
          autoComplete="current-password"
          placeholder="senha"
          className={inputClass}
        />
        <ErrorNote message={error} />
        <Button type="submit" disabled={!email || !password || loading} className="w-full">
          {loading && <Spinner />} Entrar
        </Button>
      </form>
      <Link href="/esqueci-senha" className="block text-center text-sm text-muted hover:text-fg">
        Esqueci minha senha
      </Link>
    </AuthCard>
  );
}
