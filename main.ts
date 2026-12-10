f=require('fs'),p='/input/',i=f.readdirSync(p)[0],s=f.readFileSync(p+i)+''
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
