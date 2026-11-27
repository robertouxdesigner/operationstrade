-- Diário de Trades — mudanças aplicadas no Supabase (projeto oczmmocbqexpqwowevbs)
-- Registro histórico: tudo abaixo JÁ FOI APLICADO. Não precisa rodar de novo.

-- 1) Tabela de trades (26/11/2026)
create table public.trades (
  id bigint generated always as identity primary key,
  data date not null default current_date,
  ativo text not null,
  mercado text not null default 'Ações',
  direcao text check (direcao in ('Compra','Venda')),   -- opcional desde 27/11
  quantidade numeric not null check (quantidade > 0),
  preco_entrada numeric,
  preco_saida numeric,
  custos numeric not null default 0,
  resultado numeric not null,                              -- líquido, em R$
  estrategia text,
  observacoes text,
  exemplo boolean not null default false,                  -- linhas de exemplo
  criado_em timestamptz not null default now()
);
create index trades_data_idx on public.trades (data);
alter table public.trades enable row level security;

-- 2) Vários usuários: cada trade pertence a quem registrou (27/11/2026)
alter table public.trades add column user_id uuid references auth.users(id) on delete cascade default auth.uid();
create index trades_user_idx on public.trades (user_id, data);
create policy "trades: ler os próprios"    on public.trades for select to authenticated using (user_id = (select auth.uid()));
create policy "trades: inserir os próprios" on public.trades for insert to authenticated with check (user_id = (select auth.uid()));
create policy "trades: editar os próprios"  on public.trades for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "trades: apagar os próprios"  on public.trades for delete to authenticated using (user_id = (select auth.uid()));

-- 3) Notícias e índices, compartilhados e só leitura para quem está logado
create table public.noticias (
  id bigint generated always as identity primary key,
  ordem int not null, titulo text not null, fonte text not null, url text,
  coletado_em timestamptz not null default now()
);
create table public.indices (
  id bigint generated always as identity primary key,
  ordem int not null, indice text not null, valor numeric not null,
  unidade text not null default 'pts', variacao_pct numeric, fonte text,
  coletado_em timestamptz not null default now()
);
alter table public.noticias enable row level security;
alter table public.indices enable row level security;
create policy "noticias: leitura para logados" on public.noticias for select to authenticated using (true);
create policy "indices: leitura para logados"  on public.indices  for select to authenticated using (true);
