# ADR 0017: Google Calendar como única fonte da verdade

## Status

Aceito (2026-12-23). Supera o [ADR 0010](0010-mcp-reminders-oauth.md) (MCP para Lembretes) e o [ADR 0014](0014-google-tasks-device-screen.md) (Google Tasks no display).

## Decisão

O Ambient Calendar Display mostra só agenda, e a agenda vem só do Google Calendar. Saem do projeto:

- **Lembretes manuais** (Events `source: manual`): rotas de escrita em `/api/events`, formulário na Agenda web e tipos de escrita. A Agenda web fica somente leitura.
- **Google Tasks**: escopo `tasks.readonly`, modo OAuth `connect_tasks`, tabelas `GoogleTask`/`GoogleTaskList`, campo `tasks` do `GET /api/device/schedule` e a Tela de Tarefas por swipe no firmware.
- **Conector MCP próprio** (`/mcp`, Autorização MCP, KV `OAUTH_KV`): quem quiser ler ou alterar a agenda por um assistente de IA usa o MCP do Google Calendar.

A migração D1 `0005_google_calendar_only.sql` remove as tabelas e colunas que deixaram de ser usadas e apaga os Events manuais. Migrações antigas não mudam.

## Consequências

- Criar ou alterar um Event é sempre no Google Calendar; o display e a web só refletem.
- Firmware antigo continua funcionando com o backend novo, porque o campo `tasks` era opcional no parse.
- O namespace KV `OAUTH_KV` fica órfão na conta Cloudflare até ser apagado à mão.

**Considered:** manter o MCP só lendo eventos (rejeitado: duplica o que o MCP do Google Calendar já faz).
