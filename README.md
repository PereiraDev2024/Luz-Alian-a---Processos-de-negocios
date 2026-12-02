# Luz de Aliança Fotografia

Landing page demonstrativa para fotografia de casamentos na Grande Vitória, ES. O site usa HTML, CSS e JavaScript sem dependências ou compilação.

## Abrir localmente

Rode `node servir.mjs` e abra `http://localhost:8080`. Não há dependências para instalar. As fotografias e fontes são carregadas de serviços externos e precisam de internet.

## Chatbot e integração Google

O chatbot usa `chat-config.js`, `chat-content.js`, `chatbot.css` e `chatbot.js`. O formulário principal e o chatbot compartilham `lead-service.js`. O modo inicial é `demonstracao`: mostra uma prévia e não envia dados. Homologação sem endpoint de teste também fica em demonstração. Produção só envia quando há URL `/exec` válida configurada; a interface exige resposta JSON `{ "ok": true }` para mostrar registro confirmado. Erros de CORS ou respostas que não possam ser lidas aparecem como não confirmados.

A configuração recebida descreve a aba `Leads` e seu esquema de nove colunas, mas não forneceu a URL `/exec` nem número comercial de WhatsApp. Não configurei destinos inventados. `apps-script/Code.gs` contém o receptor de referência para a aba `Leads`; revise e publique-o no Apps Script vinculado à planilha já existente, se necessário. Em `chat-config.js`, configure URLs distintas para teste e produção, modo e número comercial. Antes de produção, verifique o acesso Web App, permissões, JSON de resposta e CORS do domínio do site. Faça um teste claramente identificado na planilha de testes.

O assistente envia apenas após confirmação explícita e evita cliques duplicados. A URL de WhatsApp só aparece quando o número estiver configurado. Configure políticas de acesso, retenção e exclusão dos dados antes do uso comercial.

## Conteúdo demonstrativo

`Marina`, contato, portfólio e depoimento são conteúdo fictício. As imagens do Unsplash são ilustrativas, não fotos autorais de clientes; trocar por imagens próprias autorizadas e revisar créditos/licenças antes da divulgação comercial. Pacotes e preços ficam sob consulta. Ajuste também e-mail, redes sociais, domínio e política de privacidade.

## Documentação

- `docs/canvas-swot.md`
- `docs/plano-de-negocios.md`
- `docs/Canvas.pdf` e `docs/SWOT.pdf` (também há uma versão combinada)
- `docs/guia-google.md`
- `privacidade.html`
- `apps-script/Code.gs` (receptor para a aba `Leads`)

Os PDFs-modelo citados no briefing não estavam entre os anexos fornecidos. Os documentos seguem a estrutura descrita no próprio briefing. Hipóteses, estimativas e dados pendentes estão identificados.
