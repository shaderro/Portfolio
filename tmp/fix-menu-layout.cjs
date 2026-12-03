const fs = require('fs');
const ts = require('typescript');
const file = 'src/components/xreal/SpatialMenu.tsx';
let source = fs.readFileSync(file, 'utf8');
// Scale complete scenes, never individual hands or icons within a scene.
const unwrap = new Set(['613.553', '18.519', '163.124']);
let ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
let edits = [];
function walk(node) {
  if (ts.isJsxElement(node) && node.openingElement.tagName.getText(ast) === 'ScaledFigure') {
    const width = node.openingElement.attributes.properties.find(a => a.name?.text === 'width');
    if (unwrap.has(width?.initializer?.expression?.getText(ast))) {
      edits.push([node.closingElement.getStart(ast), node.end, ''], [node.getStart(ast), node.openingElement.end, '']);
    }
  }
  ts.forEachChild(node, walk);
}
walk(ast);
for (const [start,end,text] of edits.sort((a,b)=>b[0]-a[0])) source=source.slice(0,start)+text+source.slice(end);
source=source.replace('width={1280} height={600}', 'width={650} height={600}').replace('width={1280} height={680}', 'width={650} height={680}');
ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
edits=[];
function wrap(node) {
  if(ts.isJsxElement(node)) {
    const id=node.openingElement.attributes.properties.find(a=>a.name?.text==='data-node-id')?.initializer?.text;
    const size={'2384:4012':[650,672], '2260:4019':[1000,994]}[id];
    if(size) {
      edits.push([node.end,node.end,'</ScaledFigure>'],[node.getStart(ast),node.getStart(ast),`<ScaledFigure width={${size[0]}} height={${size[1]}}>`]);
    }
  }
  ts.forEachChild(node,wrap);
}
wrap(ast);
for(const [start,end,text] of edits.sort((a,b)=>b[0]-a[0])) source=source.slice(0,start)+text+source.slice(end);
fs.writeFileSync(file,source);
// A split motion target must animate only its inner marker, not both wrappers.
const cssFile='src/styles/spatial-menu-motion.css';
let css=fs.readFileSync(cssFile,'utf8');
for(const id of [...source.matchAll(/data-motion-for="([^"]+)"/g)].map(m=>m[1])) {
  css=css.replaceAll(`.xreal-case [data-node-id="${id}"],.xreal-case [data-motion-for="${id}"]`,`.spatial-menu [data-motion-for="${id}"]`);
}
fs.writeFileSync(cssFile,css);
