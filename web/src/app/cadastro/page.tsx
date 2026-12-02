"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard, callbackUrl, inputClass, MIN_PASSWORD } from "@/components/AuthForm";
import { Button, ErrorNote, Spinner } from "@/components/ui";
import { browserClient } from "@/lib/supabase/browser";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { data, error } = await browserClient().auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: nome.trim() }, emailRedirectTo: callbackUrl("/estilo") },
    });
    setLoading(false);
    if (error) {
      setError(
        error.code === "user_already_exists"
          ? "Já existe uma conta com esse e-mail. Entre ou recupere a senha."
          : error.code === "weak_password"
            ? "Escolha uma senha mais forte."
            : "Não consegui criar a conta. Tente de novo em instantes.",
      );
      return;
    }
    // Com confirmação de e-mail desligada, a sessão já vem pronta.
    if (data.session) window.location.href = "/estilo";
    else setSent(true);
  }

  if (sent) {
    return (
      <AuthCard
        title="Confira seu e-mail"
        hint={
          <>
            Mandamos um link para <span className="text-fg">{email.trim()}</span>. Clique nele para
            ativar a conta.
          </>
        }
      />
    );
  }

  return (
    <AuthCard
      title="Criar conta"
      hint={
        <>
          Grátis, sem cartão. Já tem conta?{" "}
          <Link href="/entrar" className="text-fg underline underline-offset-4">
            Entrar
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-3">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          autoFocus
          autoComplete="name"
          placeholder="seu nome"
          className={inputClass}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          autoComplete="email"
          placeholder="seu@email.com"
          className={inputClass}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          required
          minLength={MIN_PASSWORD}
          autoComplete="new-password"
          placeholder={`senha (mínimo ${MIN_PASSWORD} caracteres)`}
          className={inputClass}
        />
        <ErrorNote message={error} />
        <Button
          type="submit"
          disabled={!nome || !email || password.length < MIN_PASSWORD || loading}
          className="w-full"
        >
          {loading && <Spinner />} Criar conta
        </Button>
      </form>
      <p className="text-center text-xs text-muted">
        Ao criar a conta, você concorda com os termos de uso e a política de privacidade.
      </p>
    </AuthCard>
  );
}
