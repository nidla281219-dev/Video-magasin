const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2600,height:2400}});
await p.goto('file://'+path.join(__dirname,'logo.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await (await p.$('#icone')).screenshot({path:path.join(__dirname,'logo_800.png'),omitBackground:true});
await (await p.$('#banniere')).screenshot({path:path.join(__dirname,'banniere_2560x1440.png')});
await b.close();})();
