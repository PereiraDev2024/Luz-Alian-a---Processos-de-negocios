import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
for(const id of ['inicio','historia','portfolio','experiencia','contato']) assert.ok(html.includes(`id="${id}"`),`section ${id}`);
for(const field of ['nome','email','telefone','dataCasamento','local','mensagem','consentimento']) assert.ok(html.includes(`name="${field}"`),`form field ${field}`);
for(const f of ['styles.css','script.js','privacidade.html','apps-script/Code.gs','docs/Canvas.pdf','docs/SWOT.pdf','docs/Plano-de-Negocios.pdf','docs/canvas.docx','docs/swot.docx','docs/plano-de-negocios.docx']) assert.ok(existsSync(new URL(`./${f}`,import.meta.url)),f);
const js=readFileSync(new URL('./script.js',import.meta.url),'utf8');
assert.match(js,/reportValidity/); assert.match(js,/sessionStorage/); assert.match(js,/appsScriptUrl/);
console.log('Estrutura, campos obrigatórios, validação, modo demonstrativo e entregáveis: OK');
