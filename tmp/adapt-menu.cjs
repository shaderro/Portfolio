const fs=require('fs'),ts=require('typescript');
for(const file of ['src/components/xreal/SpatialMenu.tsx']){
 let src=fs.readFileSync(file,'utf8'),edits=[];
 const ast=ts.createSourceFile(file,src,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 function visit(n){if(ts.isJsxElement(n)){
 const attrs=n.openingElement.attributes.properties; const attr=name=>attrs.find(a=>a.name?.text===name)?.initializer?.text||'';
 const cls=attr('className'),name=attr('data-name');let w=cls.match(/(?:^| )w-\[([\d.]+)px\]/)?.[1],h=cls.match(/(?:^| )h-\[([\d.]+)px\]/)?.[1]; const ratio=cls.match(/aspect-\[([\d.]+)\/([\d.]+)\]/);
 if(name.includes('Motion')){w=ratio?.[1]||1280;h=ratio?.[2]||h;}
 if(w&&h&&!cls.includes('absolute')&&(name.includes('Motion')||(/^image \d/i.test(name)||name.startsWith('PDF ')||n.getText(ast).includes('<img')))){edits.push({start:n.getStart(ast),end:n.end,text:`<ScaledFigure width={${w}} height={${h}}>${src.slice(n.getStart(ast),n.end)}</ScaledFigure>`});return;}}
 ts.forEachChild(n,visit);}visit(ast);
 for(const e of edits.sort((a,b)=>b.start-a.start))src=src.slice(0,e.start)+e.text+src.slice(e.end);
 const pos=src.startsWith('"use client";')?13:0;src=src.slice(0,pos)+'\nimport { ScaledFigure } from "./ScaledFigure";\n'+src.slice(pos);
 fs.writeFileSync(file,src);
}

