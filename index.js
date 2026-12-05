const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.send('Hello World');
}
);


app.get('/about',(req,res)=>{
    res.send('This is the about page');
}
);


app.get('/contact',(req,res)=>{
    res.send('This is the contact page');
}
);


app.get('/info',(req,res)=>{
    res.send('This is the info page');
}
);


app.get('/detail',(req,res)=>{
    res.send('This is the detail page');
}
);
app.listen(3000,()=>{
    console.log('server:http://localhost:3000');
}
);