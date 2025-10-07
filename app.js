const express= require('express');
const app= express();
const path= require('path')
// const { v4: uuid, validate } = require('uuid');
const List= require('./List');
const PORT= 4441;

app.set('view engine', 'hbs');
app.use(express.static(path.join(__dirname,'static')))
app.use(express.urlencoded({extended:true}));


let LinkedList=[];

// ROUTERS
// customized list
app.get('/makeYourList',(req,res)=>{
    res.render('CustomizedList' ,{LinkedList})
})

app.post('/addFirst',async(req,res)=>{
    const {data}= req.body;
    if(data){
        LinkedList=List.AddFirst(data, LinkedList)
    }
    res.redirect('/makeYourList')
})
app.post('/addLast',(req,res)=>{ 
    const {data}= req.body;
    if(data){
        LinkedList=List.AddLast(data, LinkedList)
    }
    res.redirect('/makeYourList')
})
app.post('/addIndex',(req,res)=>{
    const {data, index}= req.body;
    if(data){
        LinkedList=List.AddIndex(data,index, LinkedList)
    } 
    res.redirect('/makeYourList')
})

app.get('/getFirst',(req,res)=>{
    let index=0;
    let indexNode=  List.GetIndex(index);
    res.render('CustomizedList',{indexNode,index, LinkedList})
})
app.get('/getLast',(req,res)=>{
    let index=LinkedList.length-1;
    let indexNode=  List.GetIndex(index);
    res.render('CustomizedList',{indexNode,index, LinkedList})
})
app.post('/getIndex',(req,res)=>{
    const {index}= req.body;
    if(index){
        var indexNode=  List.GetIndex(index);
        return res.render('CustomizedList',{indexNode,index, LinkedList})
    }
    res.redirect('/makeYourList') 
}) 

app.get('/deleteFirst',(req,res)=>{
    LinkedList= List.DeleteFirst(LinkedList)
    res.redirect('/makeYourList')
})
app.get('/deleteLast',(req,res)=>{
    LinkedList= List.DeleteLast(LinkedList)
    res.redirect('/makeYourList')
})
app.post('/deleteIndex',(req,res)=>{
    const {index}=req.body;
    if(LinkedList.length>0){
        LinkedList= List.DeleteIndex(index, LinkedList)
    }
    res.redirect('/makeYourList')
})

app.get('/clear',(req,res)=>{
    LinkedList=[];
    List.Clear();
    res.redirect('/makeYourList')
})
   
app.listen(PORT,()=>{
    console.log("http://localhost:"+PORT);
}) 


// app.get('/getList', (req,res)=>{
//     res.render('index');
// })

// // random list
// app.get('/makeRandomList',(req,res)=>{
//     res.render('RandomList');
// })

// app.post('/randomList',(req,res)=>{
//     const {listSize}= req.body;    

// })