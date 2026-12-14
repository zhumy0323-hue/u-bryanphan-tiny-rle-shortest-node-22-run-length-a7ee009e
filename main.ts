import f from'fs'
f.globSync('/input/*').map(g=>f.writeFileSync(`/output/${g.slice(7,-2)}out`,`${f.readFileSync(g)}`.replace(/\d+\s|(\w)\1*/g,(m,c)=>c?m.length+c:'')))