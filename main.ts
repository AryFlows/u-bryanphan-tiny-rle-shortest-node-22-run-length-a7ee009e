f=require('fs'),i=f.readdirSync('/input/')[0]
f.writeFileSync(('/input/'+i).replace(/in/g,'out'),(f.readFileSync('/input/'+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))