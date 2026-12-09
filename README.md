
----------------------------------------------------
**V.2.9.2-S** - doug-aut8/cp-aut8-tracking - 09/12/2026

- Pensando em diminuir o egress do supabase, foram criadas as RPCs :

-- ==============================================================================
-- 1. RPC: RESUMO DE CARRINHOS ABANDONADOS
-- Agrega no banco os carrinhos abandonados, ticket médio e valor perdido,
-- considerando o último evento por sessão/visitante e descartando compras posteriores.
-- ==============================================================================


-- ==============================================================================
-- 2. RPC: PERFIL DE COMPRADORES (NOVOS VS RECORRENTES / JORNADA)
-- Cruza os visitantes e pedidos no PostgreSQL sem precisar baixar milhares
-- de registros de product_events em lotes no navegador.
-- ==============================================================================



-- ==============================================================================
-- 3. RPC: LTV DE CLIENTES (COM PAGINAÇÃO SERVER-SIDE DE 50 E CARGA SOB DEMANDA)
-- Substitui a versão anterior. Retorna os resumos consolidados de imediato
-- e carrega fatias de até 50 clientes apenas quando solicitado na tela.
-- ==============================================================================


