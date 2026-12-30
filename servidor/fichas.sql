-- Tabela que recebe as fichas (Supabase / Postgres). A chave pública só consegue INSERIR: não lê, não muda, não apaga.
create table public.fichas (
  n bigint generated always as identity primary key,
  recebida_em timestamptz not null default now(),
  pokemon_id bigint not null check (pokemon_id > 0),
  especie text not null check (char_length(especie) between 2 and 40),
  nivel integer not null check (nivel between 1 and 99999),
  iv smallint[] not null check (array_length(iv, 1) = 6 and array_position(iv, null) is null and 1 <= all (iv) and 32 >= all (iv)),
  qualidade numeric(5,3) not null check (qualidade > 0 and qualidade < 5),
  potencia smallint not null check (potencia between 1 and 5),
  shiny boolean not null
);
create index fichas_pokemon on public.fichas (pokemon_id, recebida_em desc);
alter table public.fichas enable row level security;
revoke all on public.fichas from anon, authenticated;
grant insert (pokemon_id, especie, nivel, iv, qualidade, potencia, shiny) on public.fichas to anon;
create policy "so inserir" on public.fichas for insert to anon with check (true);

-- A ficha mais nova de cada pokémon. Só para quem administra o banco.
create view public.fichas_atuais with (security_invoker = true) as
  select distinct on (pokemon_id) * from public.fichas order by pokemon_id, recebida_em desc;
revoke all on public.fichas_atuais from anon, authenticated;
-- Dados mandados pelo público podem ser falsos: confira antes de usar.
