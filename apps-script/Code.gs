/* Receptor do site + chatbot. Vincule este código à planilha já criada com a aba Leads. */
const NOME_ABA = 'Leads';

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    lock.waitLock(15000); locked = true;
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOME_ABA);
    if (!sheet) throw new Error('Aba "Leads" não encontrada.');
    const dados = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : (e && e.parameter ? e.parameter : {});
    const required = ['nome','email','telefone','data_casamento','local_casamento','mensagem','origem'];
    if (required.some(k => dados[k] === undefined || dados[k] === null)) throw new Error('Campos obrigatórios ausentes.');
    if (!String(dados.nome).trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(dados.email).trim()) || String(dados.telefone).replace(/\D/g,'').length < 8) throw new Error('Nome, e-mail ou telefone inválido.');
    const origins = ['Site','Chatbot','WhatsApp'];
    const origem = origins.includes(dados.origem) ? dados.origem : '';
    if (!origem) throw new Error('Origem inválida.');
    const row = sheet.getLastRow()+1;
    const clean = value => { const s=String(value??'').trim().slice(0,4000); return /^[=+@\-]/.test(s) ? "'"+s : s; };
    sheet.getRange(row,1,1,9).setValues([[new Date(),clean(dados.nome),clean(dados.email),clean(dados.telefone),clean(dados.data_casamento),clean(dados.local_casamento),clean(dados.mensagem),origem,'Novo']]);
    sheet.getRange(row,1).setNumberFormat('dd/mm/yyyy hh:mm:ss');
    sheet.getRange(row,4).setNumberFormat('@');
    if (dados.data_casamento) sheet.getRange(row,5).setNumberFormat('dd/mm/yyyy');
    return output({ok:true,message:'Lead registrado com sucesso.'});
  } catch (err) {
    return output({ok:false,error:String(err.message||err)});
  } finally { if (locked) lock.releaseLock(); }
}

function output(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
