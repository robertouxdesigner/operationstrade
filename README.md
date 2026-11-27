# Diário de Trades — web app

App mobile para registrar trades de mini índice (WINZ26), acompanhar a meta diária (2.200 pts / R$ 1.320), ver índices e notícias do mercado. Cada usuário liberado tem o **próprio diário**: um não vê os trades do outro.

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `webapp/index.html` | O app inteiro, em um único arquivo. É ele que você publica. |
| `supabase/migracao.sql` | Registro das mudanças feitas no banco (já aplicadas; não precisa rodar de novo). |
| `conversa/registro-da-conversa.md` | Registro desta conversa com o Claude. |
| `dashboard-claude/` | Cópia do dashboard publicado no Claude (página, consultas e uma foto das notícias e índices), salva em 27/11/2026. É só um backup: não funciona aberto fora do Claude e não se atualiza sozinha. |

## 1. Liberar só quem você quiser (Supabase)

No painel do Supabase, projeto **Operationtrade**:

1. **Authentication → Sign In / Providers → Email**: deixe o Email ligado e **desligue "Allow new users to sign up"**. Assim ninguém cria conta sozinho.
2. **Authentication → Users → Add user → Send invitation**: digite o e-mail de cada pessoa que você quer liberar (inclusive o seu). Ela recebe um convite por e-mail.
3. **Authentication → URL Configuration**: em **Site URL** coloque o endereço onde o app foi publicado (ex.: `https://diario-de-trades.netlify.app`) e adicione o mesmo endereço em **Redirect URLs**.
4. Opcional (entrar com código em vez de link): em **Authentication → Emails → Magic Link**, inclua `{{ .Token }}` no texto do e-mail. O app aceita o link e o código.

Para tirar o acesso de alguém: **Authentication → Users → … → Delete user** (os trades dessa pessoa são apagados junto).

## 2. Publicar o app (gratuito)

**Netlify (mais simples):** acesse https://app.netlify.com/drop e arraste a pasta `webapp`. Em segundos você recebe um link `https://….netlify.app`. Depois, em *Site configuration → Change site name*, dê um nome melhor.

**Vercel:** `npx vercel` dentro da pasta `webapp`, ou importe a pasta pelo site.

Depois de publicar, volte ao passo 1.3 e coloque o link final no Supabase.

No celular, abra o link e use **Compartilhar → Adicionar à Tela de Início** para ele abrir como app.

## 3. Como os dados funcionam

- **Trades**: tabela `trades`. Cada linha guarda o `user_id` de quem registrou; as regras de segurança (RLS) só deixam cada usuário ler, criar e apagar os próprios trades.
- **Notícias e índices**: tabelas `noticias` e `indices`, iguais para todos. Uma **tarefa agendada no Claude** lê InfoMoney, Investing.com, InvestNews e TradeMap a cada hora no pregão (seg–sex, 10h07–18h07) e grava nelas. Os índices do TradeMap têm 15 minutos de atraso.
- **Chave no código**: o `index.html` usa a chave *publishable* do Supabase. Ela é feita para ficar no navegador; quem protege os dados são as regras RLS. **Nunca** coloque a chave `service_role` no app.
- **Custos**: estimados em R$ 0,50 por contrato (ida e volta). Para mudar, altere `CUSTO_POR_CONTRATO` no início do script.
- **Meta**: `META_RS` e `META_PTS` no início do script.

## 4. Seu diário antigo (dashboard do Claude)

Os trades registrados pelo dashboard do Claude ficam sem dono (`user_id` vazio) e **não aparecem no web app**. Os 38 trades de exemplo também estão nesse grupo. Quando você criar sua conta no app, peça ao Claude para passar seus trades reais para o seu usuário (e apagar os exemplos).
