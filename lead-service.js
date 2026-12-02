(() => {
  const cfg = window.LUZ_CHAT_CONFIG || {};
  function resolveMode() {
    if (cfg.modo === "producao" && /^https:\/\/.+\/exec(?:\?.*)?$/.test(cfg.appsScriptUrl || "")) return {name:"producao", url:cfg.appsScriptUrl};
    if (cfg.modo === "homologacao" && /^https:\/\/.+\/exec(?:\?.*)?$/.test(cfg.appsScriptUrlTeste || "") && cfg.appsScriptUrlTeste !== cfg.appsScriptUrl) return {name:"homologacao", url:cfg.appsScriptUrlTeste};
    if (cfg.modo === "demonstracao") return {name:"demonstracao", url:""};
    if (cfg.modo === "homologacao") return {name:"demonstracao", url:"", fallback:true};
    return {name:"configuracao-invalida", url:""};
  }
  async function submit(lead, origin) {
    const mode=resolveMode();
    const payload={nome:String(lead.nome||"").trim(),email:String(lead.email||"").trim(),telefone:String(lead.telefone||"").trim(),data_casamento:String(lead.data_casamento||""),local_casamento:String(lead.local_casamento||"").trim(),mensagem:String(lead.mensagem||"").trim(),origem:origin};
    if(!payload.nome||!/^\S+@\S+\.\S+$/.test(payload.email)||!payload.telefone)throw new Error("Confira nome, e-mail e telefone antes de continuar.");
    if(!["Site","Chatbot","WhatsApp"].includes(payload.origem))throw new Error("Origem de contato inválida.");
    if(mode.name==="configuracao-invalida")throw new Error("A produção está selecionada, mas o endpoint de produção não está configurado.");
    if(mode.name==="demonstracao")return {ok:true,mode:mode.fallback?"demonstracao-sem-endpoint-de-teste":"demonstracao",payload};
    const response=await fetch(mode.url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
    if(!response.ok)throw new Error(`O endpoint respondeu com HTTP ${response.status}.`);
    let result;try{result=await response.json()}catch{throw new Error("O endpoint não retornou uma resposta JSON legível.")}
    if(result?.ok!==true)throw new Error(result?.error||result?.message||"O Apps Script não confirmou o registro.");
    return {ok:true,mode:mode.name,payload};
  }
  window.LeadService=Object.freeze({submit,resolveMode});
})();
