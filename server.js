const express = require('express');
const app = express();//server instance create karna 
app.get('/',(req,res)=>{
    res.send('hello world!')//jab bhi home page pe jayenge to hello world print hoga
})
app.get('/about',(req,res)=>{
    res.send('this is about page...')//jab bhi about page pe jayenge to this is about page print hoga
})
app.get('/contact',(req,res)=>{
    res.send('this is contact page ...')//jab bhi contact page pe jayenge to this is contact page print hoga
    //ye 3 route hai jisme se har ek route pe alag alag response milega
})
app.listen(3000)//server start krta hai 

