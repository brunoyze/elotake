-- Projetos novos do Supabase não dão acesso automático às tabelas de public:
-- cada papel recebe só o que usa. O RLS continua decidindo quais linhas cada um vê.

grant select on public.usuarios, public.consumo, public.consumo_mensal to authenticated;
grant select, insert, update, delete on public.estilos, public.projetos, public.versoes to authenticated;
revoke truncate, references, trigger on public.usuarios, public.estilos, public.projetos, public.versoes,
  public.consumo, public.consumo_mensal from authenticated;

-- Chave secreta (servidor e, no futuro, cobrança): acesso total, ignora o RLS.
grant select, insert, update, delete on public.usuarios, public.estilos, public.projetos, public.versoes,
  public.consumo to service_role;
grant select on public.consumo_mensal to service_role;
