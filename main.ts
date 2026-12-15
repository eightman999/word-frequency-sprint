// Word frequency: reads each whole case file, then extracts every run of
// lowercase letters with a regex and counts them in a Map, so words like
// "constructor" are counted correctly. Entries are sorted by count
// descending, then by word ascending, and the first ten are written as
// word-count lines to the matching .out file.
// The counter is deterministic and uses a Map rather than a plain object, so prototype-named words count correctly.
let fs=require("fs"),I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";fs.mkdirSync(O,{recursive:true});for(let f of fs.readdirSync(I))if(f.endsWith(".in")){let t=fs.readFileSync(I+"/"+f,"utf8"),m=new Map;for(let w of t.match(/[a-z]+/g)||[])m.set(w,(m.get(w)||0)+1);let a=[...m].sort((x,y)=>y[1]-x[1]||(x[0]<y[0]?-1:x[0]>y[0]?1:0)).slice(0,10);fs.writeFileSync(O+"/"+f.slice(0,-3)+".out",a.map(e=>e[0]+" "+e[1]).join("\n")+(a.length?"\n":""))}
