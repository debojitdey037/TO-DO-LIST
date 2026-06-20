const express = require("express");
const app = express();
const PORT = 4000;

const path = require("path")
const {v4:uuid} = require("uuid")


app.use(express.static(path.join(__dirname,"public")))
app.use(express.json())

let TODOS = [];

app.get("/todo/all",(req,res)=>{
  try {
    res.status(200).json({message:"todos fetched",todos:TODOS})
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
})

app.post("/todo/create",(req,res)=>{
  try {
    const task = req.body.task;
    const todo = {
      id:uuid(),
      task:task,
      status:false,
      createdAt: new Date().toLocaleTimeString()
    }
    TODOS.unshift(todo);
    res.status(201).json({message:"todo created",todos:TODOS})
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
})

app.delete("/todo/:id/delete",(req,res)=>{
  try {
    const id = req.params.id;
    TODOS = TODOS.filter((todo)=>{
      return todo.id !== id
    })
    res.status(202).json({message:"Todo deleted",todos:TODOS})
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
})

app.put("/todo/:id/update",(req,res)=>{
  try {
    const id = req.params.id;
    TODOS = TODOS.map((todo)=>{
      if(todo.id === id){
        todo.status = !todo.status;
      }
      return todo;
    })
    res.status(200).json({message:"Todo updated", todos:TODOS})
  } catch (error) {
    console.log(error);
    res.status(500).json({message:error.message})
  }
})

app.listen(PORT,(req,res)=>{
  console.log(`server is live at http://localhost:${PORT}`);
})