const form=document.querySelector('#quote-form'),status=document.querySelector('#form-status'),note=document.querySelector('#demo-note');
const phoneField=form.elements.telefone,dateField=form.elements.dataCasamento;phoneField.inputMode='numeric';phoneField.maxLength=16;phoneField.placeholder='(27) 99238-5084';dateField.type='text';dateField.inputMode='numeric';dateField.maxLength=10;dateField.placeholder='DD-MM-AAAA';dateField.setAttribute('aria-label','Data do casamento, no formato dia-mês-ano');
phoneField.addEventListener('input',()=>phoneField.value=window.LUZ_INPUT_MASKS.phone(phoneField.value));dateField.addEventListener('input',()=>dateField.value=window.LUZ_INPUT_MASKS.date(dateField.value));
document.querySelector('#year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
form.addEventListener('submit',async e=>{
 e.preventDefault();status.textContent='';if(!form.reportValidity()||form.elements.website.value)return;
 const button=form.querySelector('[type=submit]');if(button.disabled)return;button.disabled=true;
 const d=Object.fromEntries(new FormData(form));if(d.dataCasamento&&!window.LUZ_INPUT_MASKS.validDate(d.dataCasamento)){status.textContent='Informe a data do casamento no formato DD-MM-AAAA.';button.disabled=false;return}const lead={nome:d.nome,email:d.email,telefone:d.telefone,data_casamento:d.dataCasamento?window.LUZ_INPUT_MASKS.iso(d.dataCasamento):'',local_casamento:d.local,mensagem:d.mensagem};
 try{const result=await window.LeadService.submit(lead,'Site');
  if(result.mode.startsWith('demonstracao')){status.textContent='Prévia demonstrativa: nenhum dado foi enviado.';note.textContent=`Prévia do pedido: ${lead.nome} · ${lead.email} · ${lead.telefone}. Nenhum dado enviado.`;}
  else {status.textContent='Solicitação registrada. Obrigada!';note.textContent='O Apps Script confirmou o registro na planilha.';}
  form.reset();
 }catch(err){status.textContent=`Não foi possível confirmar o pedido: ${err.message} Tente novamente ou use o atendimento virtual.`;note.textContent='O pedido não foi marcado como registrado.'}
 finally{button.disabled=false}
});
document.querySelectorAll('a[href="#contato"]').forEach(a=>a.addEventListener('click',e=>{if(window.LuzChat){e.preventDefault();window.LuzChat.open({quote:true,origin:'CTA do site'})}}));
