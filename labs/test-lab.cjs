// Dependency-free simulation logic and panel smoke tests. Not a visual browser test.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname,"lab.js"),"utf8");
const ids = new Map();
function element(id) {
 if(!ids.has(id)) ids.set(id, {value:"",innerHTML:"",textContent:"",dataset:{},addEventListener(){},querySelectorAll(){return []},setAttribute(){},scrollIntoView(){},focus(){}});
 return ids.get(id);
}
const ctx=vm.createContext({document:{getElementById:element},window:{addEventListener(){}},location:{hash:""},console});
vm.runInContext(source,ctx);
function evaluate(code){return vm.runInContext(code,ctx)}
assert.equal(evaluate("network('Staff (10)','Internet','HTTPS','Both healthy').allow"),true);
assert.equal(evaluate("network('Student (20)','Security (50)','HTTPS','Both healthy').allow"),false);
assert.equal(evaluate("network('Staff (10)','Internet','HTTPS','Primary offline').path"),"Backup WAN 100%");
assert.equal(evaluate("network('Staff (10)','Internet','HTTPS','Both offline').allow"),false);
assert.equal(evaluate("compliance('Windows',true,true,true,true).pass"),true);
assert.equal(evaluate("compliance('Windows',false,true,true,true).pass"),false);
assert.equal(evaluate("recovery(4,8,3,6,true).pass"),true);
assert.equal(evaluate("recovery(4,8,5,6,true).pass"),false);
assert.equal(evaluate("recovery(4,8,3,6,false).pass"),false);
assert.equal(evaluate("rankVendors(100,0,0)[0].name"),"Vendor B");
assert.equal(evaluate("rankVendors(0,100,0)[0].name"),"Vendor C");
assert.equal(evaluate("priority('3','3')"),"P1");
assert.equal(evaluate("priority('2','2')"),"P2");
assert.equal(evaluate("priority('1','1')"),"P3");
assert.equal(evaluate("assets.length"),48);
const csv=evaluate("csv(assetHeaders,assetRows(assets))");
assert.equal(csv.replace(/\r\n/g,"\n"),fs.readFileSync(path.join(__dirname,"assets/inventory.csv"),"utf8").replace(/\r\n/g,"\n"));
const inputs={
 network:{source:"Staff (10)",dest:"Internet",service:"HTTPS",wan:"Both healthy"},
 intune:{os:"Windows",encrypted:"Yes",patched:"Yes",mfa:"Yes",managed:"Yes"},
 assets:{site:"All sites",status:"All statuses",compliant:"All",search:""},
 automation:{autoSite:"All sites",mode:"Exceptions only"},
 procurement:{budget:"3000000",price:"40",delivery:"25",quality:"35"},
 recovery:{rpo:"4",rto:"8",backup:"3",restore:"6",verified:"Yes"},
 sop:{incident:"Campus network outage",impact:"3",urgency:"3"}
};
for (const [lab,fields] of Object.entries(inputs)){
 for(const [id,value] of Object.entries(fields)){const e=element(id);e.value=value;e.min="0";e.max="10000000"}
 evaluate("open("+JSON.stringify(lab)+")");
 assert.ok(element("controls").innerHTML.includes("inputs"));
 assert.ok(element("results").innerHTML.length>150);
 assert.ok(element("lab-doc").href.endsWith("README.md"));
 console.log("PASS "+lab);
}
console.log("PASS data parity, network, compliance, recovery, procurement and priority calculations");
