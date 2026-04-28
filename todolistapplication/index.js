const express = require('express');
const app = express();
app.use(express.json());

const todos=['Buy groceries', 'Clean the house', 'Finish homework'];

app.get('/',(req,res)=>{
    res.status(200).send('Home Page')
})

app.get('/todos',(req,res)=>{
    res.status(200).send(todos)
})

app.post('/todos',(req,res)=>{
    const newtask = req.body.item;
    todos.push(newtask) 
    res.status(201).send('Task added successfully');
})
const port = 3000;

app.delete('/todos',(req,res)=>{
    const taskToDelete = req.body.item;
    const index = todos.indexOf(taskToDelete);
    if(index > -1){
        todos.splice(index,1);
        res.status(200).send('Task deleted successfully');
    }   else{
        res.status(404).send('Task not found');
    }
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})