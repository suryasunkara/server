const experess = require('express');

const app = experess()

app.get('/',(req,res)=>{
    res.send({hi:"Deployed successfully using render"})
})

app.listen(5000)