# Guia de configuração — Google Sheets, Apps Script e Gmail

## Componentes

O navegador envia um POST ao Web App; o script acrescenta uma linha com data/hora, dados do pedido e consentimento; em seguida, MailApp notifica a fotógrafa e envia confirmação ao cliente. O protótipo não contém URL nem credenciais e permanece em modo demonstrativo até configurar `appsScriptUrl` em `script.js`.

## Configuração

1. Crie uma planilha Google dedicada. Copie o ID da URL e restrinja o acesso à conta responsável.
2. Em **Extensões → Apps Script**, cole `apps-script/Code.gs`.
3. Edite o objeto `CONFIG`: ID da planilha, e-mail da fotógrafa e nome da aba, se necessário.
4. Selecione `setupSheet` e clique **Executar**. Autorize o acesso solicitado. A aba terá as colunas: Solicitado em, Nome, E-mail, Telefone, Data do casamento, Local do evento, Mensagem e Consentimento.
5. Use **Implantar → Nova implantação → Aplicativo da Web**. Execute como a conta proprietária; defina o acesso compatível com o uso público e revise a exposição dos dados. Copie a URL terminada em `/exec`.
6. No início de `script.js`, preencha `appsScriptUrl` com a URL publicada. Publique o site por HTTPS.
7. Envie pedido de teste com e-mail controlado. Confirme linha, notificação e confirmação. Teste também e-mail inválido, campos ausentes e falha de autorização. Consulte o painel **Execuções** do Apps Script.

## Limites importantes

O endpoint é público e pode receber spam; monitore execuções e cotas, limite acesso à planilha e não inclua segredos no HTML/JavaScript. O frontend usa `no-cors`: o navegador não consegue ler a resposta do script, então o estado “enviado” indica que a solicitação foi iniciada, não comprova que linha ou e-mail foram concluídos. A confirmação deve ser conferida na planilha e nos registros. A gravação pode ocorrer mesmo se o envio de e-mail falhar. Para uso real, adote medidas contra abuso e um procedimento de correção/exclusão de registros.

O formulário pede consentimento, mas a configuração jurídica, o prazo de retenção e os canais de atendimento precisam ser definidos pelo empreendimento. Implemente e publique somente após revisão da política de privacidade e das permissões. Google pode alterar interface, cotas e regras de implantação; consulte a documentação oficial ao configurar: [Aplicativos da Web do Apps Script](https://developers.google.com/apps-script/guides/web) e [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app).
