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

-- Dono da ficha, equipe e "apagar meus dados". Aplicar ANTES de publicar a extensão nova. A extensão antiga continua funcionando.
-- treinador = código feito com o nome (PBKDF2-SHA256, sal 'pokeidle-hud/1', 600000 voltas, 16 bytes). É dado pessoal: quem sabe o nome confere.
-- chave = sha256 do segredo que só existe no navegador da pessoa. O segredo nunca é guardado aqui.
begin;

alter table public.fichas
  add column treinador text check (treinador ~ '^[0-9a-f]{32}$'),
  add column chave text check (chave ~ '^[0-9a-f]{64}$'),
  add constraint fichas_dono_apagavel check (treinador is null or chave is not null);
create index fichas_chave on public.fichas (chave) where chave is not null;
create index fichas_treinador on public.fichas (treinador) where treinador is not null;
grant insert (treinador, chave) on public.fichas to anon;

create or replace view public.fichas_atuais with (security_invoker = true) as
  select distinct on (pokemon_id) * from public.fichas order by pokemon_id, recebida_em desc;
revoke all on public.fichas_atuais from anon, authenticated;

-- Uma linha por conta do jogo e navegador. Sem política e sem permissão: o público só chega aqui pelas funções abaixo.
create table public.equipes (
  chave text primary key check (chave ~ '^[0-9a-f]{64}$'),
  treinador text not null check (treinador ~ '^[0-9a-f]{32}$'),
  atualizada_em timestamptz not null default now(),
  equipe jsonb not null check (pg_column_size(equipe) < 6000)
);
create index equipes_treinador on public.equipes (treinador, atualizada_em desc);
alter table public.equipes enable row level security;
revoke all on public.equipes from anon, authenticated;

-- Confere cada campo. Qualquer coisa fora do combinado (campo a mais, tipo errado, número fora da faixa) = falso.
create function public.equipe_valida(e jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare p jsonb; v jsonb; n int;
begin
  if e is null or jsonb_typeof(e) <> 'object' or length(e::text) > 5000 or (e - array['pokemon','tabuleiro']) <> '{}'::jsonb
     or jsonb_typeof(e->'pokemon') is distinct from 'array' or jsonb_array_length(e->'pokemon') not between 1 and 5 then return false; end if;
  for p in select x from jsonb_array_elements(e->'pokemon') x loop
    if jsonb_typeof(p) <> 'object' or (p - array['id','especie','mega','tipos','nivel','iv','qualidade','potencia','shiny','golpe','refino']) <> '{}'::jsonb
       or ((p->'id')::text ~ '^[1-9][0-9]{0,12}$') is not true or (p->>'especie' ~ '^[a-z0-9_]{2,40}$') is not true
       or ((p->'nivel')::text ~ '^[1-9][0-9]{0,4}$') is not true or ((p->'potencia')::text ~ '^[1-5]$') is not true
       or ((p->'qualidade')::text ~ '^[0-4](\.[0-9]{1,6})?$') is not true
       or jsonb_typeof(p->'mega') is distinct from 'boolean' or jsonb_typeof(p->'shiny') is distinct from 'boolean'
       or jsonb_typeof(p->'tipos') is distinct from 'array' or jsonb_array_length(p->'tipos') > 2 then return false; end if;
    for v in select x from jsonb_array_elements(p->'tipos') x loop
      if (v #>> '{}' ~ '^[A-Z]{3,10}$') is not true then return false; end if;
    end loop;
    if p ? 'iv' then
      if jsonb_typeof(p->'iv') <> 'array' or jsonb_array_length(p->'iv') <> 6 then return false; end if;
      for v in select x from jsonb_array_elements(p->'iv') x loop
        if (v::text ~ '^([1-9]|[12][0-9]|3[0-2])$') is not true then return false; end if;
      end loop;
    end if;
    if p ? 'refino' then
      if jsonb_typeof(p->'refino') <> 'array' or jsonb_array_length(p->'refino') <> 5 then return false; end if;
      for v in select x from jsonb_array_elements(p->'refino') x loop
        if (v::text ~ '^[0-9]{1,3}$') is not true then return false; end if;
      end loop;
    end if;
    if p ? 'golpe' then
      v := p->'golpe';
      if jsonb_typeof(v) <> 'object' or (v - array['tipo','fisico','inicial']) <> '{}'::jsonb or (v->>'tipo' ~ '^[A-Z]{3,10}$') is not true
         or (v ? 'fisico' and jsonb_typeof(v->'fisico') <> 'boolean') or (v ? 'inicial' and jsonb_typeof(v->'inicial') <> 'boolean') then return false; end if;
    end if;
  end loop;
  if e ? 'tabuleiro' then
    if jsonb_typeof(e->'tabuleiro') <> 'array' or jsonb_array_length(e->'tabuleiro') not between 1 and 5 then return false; end if;
    for v in select x from jsonb_array_elements(e->'tabuleiro') x loop
      if jsonb_typeof(v) <> 'array' then return false; end if;
      n := jsonb_array_length(v);
      if n <> 2 or ((v->0)::text ~ '^[1-9][0-9]{0,12}$') is not true or ((v->1)::text ~ '^[12]?[0-9]$') is not true then return false; end if;
    end loop;
  end if;
  return true;
end $$;

-- Guarda ou troca a equipe de quem tem o segredo. Não devolve nada e não diz se já existia.
create function public.guarda_equipe(p_segredo text, p_treinador text, p_equipe jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (p_segredo ~ '^[0-9a-f]{64}$') is not true or (p_treinador ~ '^[0-9a-f]{32}$') is not true or public.equipe_valida(p_equipe) is not true then
    raise exception 'dados inválidos' using errcode = '22023';
  end if;
  insert into public.equipes as q (chave, treinador, equipe)
  values (encode(sha256(convert_to(p_segredo, 'UTF8')), 'hex'), p_treinador, p_equipe)
  on conflict (chave) do update set treinador = excluded.treinador, equipe = excluded.equipe, atualizada_em = now();
end $$;

-- Apaga só o que foi enviado com esse segredo. Devolve quantas linhas saíram.
create function public.apaga_dados(p_segredo text) returns integer
language plpgsql security definer set search_path = '' as $$
declare h text; a integer; b integer;
begin
  if (p_segredo ~ '^[0-9a-f]{64}$') is not true then raise exception 'dados inválidos' using errcode = '22023'; end if;
  h := encode(sha256(convert_to(p_segredo, 'UTF8')), 'hex');
  delete from public.fichas where chave = h; get diagnostics a = row_count;
  delete from public.equipes where chave = h; get diagnostics b = row_count;
  return a + b;
end $$;

revoke all on function public.equipe_valida(jsonb), public.guarda_equipe(text, text, jsonb), public.apaga_dados(text) from public, anon, authenticated;
grant execute on function public.guarda_equipe(text, text, jsonb), public.apaga_dados(text) to anon;

commit;
-- Dados mandados pelo público podem ser falsos, inclusive o código do treinador: confira antes de usar.

-- 31/12/2026: o mesmo pokémon enviado de novo pelo mesmo navegador atualiza a linha que já existe, em vez de criar outra.
create index if not exists fichas_chave_pokemon on public.fichas (chave, pokemon_id, recebida_em desc) where chave is not null;
create or replace function public.ficha_atualiza() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.chave is null then return new; end if;
  update public.fichas set recebida_em = now(), especie = new.especie, nivel = new.nivel, iv = new.iv, qualidade = new.qualidade,
    potencia = new.potencia, shiny = new.shiny, treinador = coalesce(new.treinador, treinador)
  where n = (select f.n from public.fichas f where f.chave = new.chave and f.pokemon_id = new.pokemon_id order by f.recebida_em desc limit 1);
  if found then return null; end if;
  return new;
end $$;
revoke all on function public.ficha_atualiza() from public, anon, authenticated;
create trigger ficha_atualiza before insert on public.fichas for each row execute function public.ficha_atualiza();
