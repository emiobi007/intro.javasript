const taskInput = document.getElementById("tastinput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
const themBtn = document.getElementById("themBtn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){localStorage.setItem};

function updateCounter(){counter.textContent = TaskSignal.length;

}

function renderTasks(filter="all"){tasksList.inner.HTML="";
    let filtered = tasks.filter(task=>{
        if(filter=="complated")
return task.completed;
        if(filter=="pending") return ! task.completed;
        return true ;
    });

    filtered.forEach((task,index)=>{
        const li=document.createElement("ul");

        URL.innerHTML=`span`
    })

}