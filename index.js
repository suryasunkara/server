const experess = require('express');

const app = experess()

app.get('/',(req,res)=>{
    res.send({hi:"there"})
})

app.listen(5000)