const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const canvasCtx=new Proxy({measureText:s=>({width:s.length*8})},{get:(obj,key)=>obj[key]??(()=>{})});
class Element{get firstChild(){return this.querySelector("first")} get lastChild(){return this.querySelector("last")} constructor(){this.children=[];this.style={};this.classList={add(){},remove(){},toggle(){}};this.innerHTML=''} append(...x){this.children.push(...x)} replaceChildren(...x){this.children=x} setAttribute(){} addEventListener(){} getContext(){return canvasCtx} querySelector(s){this._map??={};return this._map[s]??=new Element()} }
const elements={},document={getElementById:id=>elements[id]??=new Element,createElement:()=>new Element,addEventListener(){}};
const context=vm.createContext({document,window:{addEventListener(){}},performance:{now:()=>0},requestAnimationFrame(){},setTimeout(){},clearTimeout(){},console,assert});
const source=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];vm.runInContext(source,context);
vm.runInContext(`
assert.equal(mission,'river');next();assert.equal(step,1);next();
dispatch(units.find(u=>u.id==='water'));dispatch(units.find(u=>u.id==='customs'));
for(let i=0;i<1000;i++)advance(.05);
assert.ok(arrived('water')&&arrived('customs'));
next();chase=true;follow=true;
for(let i=0;i<1000&&step===3;i++)advance(.05);
assert.equal(step,4);assert.equal(chase,false);
reset('alarm');next();dispatch(units.find(u=>u.id==='riot'));for(let i=0;i<1000;i++)advance(.05);assert.ok(arrived('riot'));barrier=true;next();dispatch(units.find(u=>u.id==='fire'));for(let i=0;i<1000;i++)advance(.05);assert.ok(arrived('fire'));evacuated=true;next();dispatch(units.find(u=>u.id==='bomb'));for(let i=0;i<1000;i++)advance(.05);assert.ok(arrived('bomb'));inspect(0);inspect(1);inspect(2);assert.equal(step,4);assert.equal(found.size,3);cleared=true;next();assert.equal(step,5);draw();
console.log('PASS: beide Missionsabläufe, Einsatzfahrzeuge, Verfolgung, Suche, Entwarnung; Canvas-/DOM-Mocks');
`,context);
