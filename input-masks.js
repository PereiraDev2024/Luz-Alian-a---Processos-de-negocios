(() => {
 const digits=value=>String(value||'').replace(/\D/g,'');
 function phone(value){const d=digits(value).slice(0,11);if(!d)return'';if(d.length<=2)return`(${d}`;const ddd=d.slice(0,2),n=d.slice(2);return`(${ddd}) ${n.length>8?n.slice(0,5)+'-'+n.slice(5):n.length>4?n.slice(0,4)+'-'+n.slice(4):n}`}
 function date(value){const d=digits(value).slice(0,8);return d.length>4?`${d.slice(0,2)}-${d.slice(2,4)}-${d.slice(4)}`:d.length>2?`${d.slice(0,2)}-${d.slice(2)}`:d}
 function iso(value){const m=String(value||'').match(/^(\d{2})-(\d{2})-(\d{4})$/);return m?`${m[3]}-${m[2]}-${m[1]}`:''}
 function validDate(value){const v=iso(value);if(!v)return false;const d=new Date(`${v}T00:00:00Z`);return d.toISOString().slice(0,10)===v}
 window.LUZ_INPUT_MASKS=Object.freeze({digits,phone,date,iso,validDate});
})();
