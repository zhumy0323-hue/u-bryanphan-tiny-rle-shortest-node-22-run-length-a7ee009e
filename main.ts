import f from'fs'
f.readdirSync('/input').map(g=>f.writeFileSync(`/output/${g.slice(0,-3)}.out`,`${f.readFileSync('/input/'+g)}`.replace(/\d+\s|(\w)\1*/g,(m,c)=>c?m.length+c:'')))