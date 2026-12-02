"use client";

import { useEffect, useState } from "react";
import { inputClass, MIN_PASSWORD } from "@/components/AuthForm";
import { Button, ErrorNote, Spinner } from "@/components/ui";
import { browserClient } from "@/lib/supabase/browser";

export function PasswordForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [fromReset, setFromReset] = useState(false);

  useEffect(() => {
    setFromReset(new URLSearchParams(window.location.search).get("senha") === "nova");
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await browserClient().auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setError(
        error.code === "same_password"
          ? "A senha nova precisa ser diferente da atual."
          : "Não consegui trocar a senha. Tente de novo.",
      );
      return;
    }
    setPassword("");
    setDone(true);
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-line bg-panel p-6">
      <h2 className="font-semibold">{fromReset ? "Crie sua senha nova" : "Trocar senha"}</h2>
      <input
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setDone(false);
        }}
        type="password"
        required
        minLength={MIN_PASSWORD}
        autoFocus={fromReset}
        autoComplete="new-password"
        placeholder={`senha nova (mínimo ${MIN_PASSWORD} caracteres)`}
        className={inputClass}
      />
      <ErrorNote message={error} />
      {done && <p className="text-sm text-muted">Senha trocada.</p>}
      <Button type="submit" disabled={password.length < MIN_PASSWORD || loading}>
        {loading && <Spinner />} Salvar senha
      </Button>
    </form>
  );
}
