document.addEventListener("DOMContentLoaded",()=>{
    const storedTasks=JSON.parse(localStorage.getItem('tasks'))

    if (storedTasks){
        storedTasks.forEach((task)=>tasks.push(task))
        updateTasksLists();
        updateStats();
    }
})

let tasks=[];

const saveTasks=()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
}

const addTask=()=>{
    const taskInput=document.getElementById('taskInput');
    const text=taskInput.value.trim();

    if (text){
        tasks.push({text:text,completed:false});
        // taskInput.value="";
        updateTasksLists();
        updateStats();
        saveTasks();
    }
    // console.log(tasks);
};

const toggleTaskComplete=(index)=>{
    tasks[index].completed=!tasks[index].completed;
    updateTasksLists();
    updateStats();
    saveTasks();
    // console.log(tasks)
};

const deleteTask=(index)=>{
    tasks.splice(index,1);
    updateTasksLists();
    updateStats();
    saveTasks();
};

const editTask=(index)=>{
    const taskInput=document.getElementById('taskInput')
    taskInput.value=tasks[index].text;

    tasks.splice(index,1);
    updateTasksLists();
    updateStats();
    saveTasks();
};

const updateStats=()=>{
    const completeTasks=tasks.filter((task)=>task.completed).length;
    const totalTasks=tasks.length;
    const progress=(completeTasks/totalTasks)*100;
   const progressBar=document.getElementById("progress");

   progressBar.style.width= `${progress}%`;

   document.getElementById('numbers').innerText=`${completeTasks}/${totalTasks}`;

   if(tasks.length && completeTasks==totalTasks){
    blastConfetti();
   }



}


const updateTasksLists=()=>{
    const taskList=document.getElementById('task-list');
    taskList.innerHTML=''

    tasks.forEach((task,index)=>{
        const listItem=document.createElement('li');

        listItem.innerHTML=`

        <div class="taskItem">
            <div class="task ${task.completed ? 'completed':''}">
                <input type="checkbox" class="checkbox" ${task.completed ? "checked":""}/>
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <img src="https://cdn-icons-png.flaticon.com/512/6543/6543495.png"  height="30" width="30" onClick="deleteTask(${index})">
                <img  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PED8EDuL1-CrC0hTbDEoLzeNpDCr7RzCbQ&s.png" height="30" width="30" onClick="deleteTask(${index})"/> 
            </div>    
        </div>

        `;

       listItem.addEventListener('change',()=>toggleTaskComplete(index)) 
       taskList.append(listItem);
    });  
};

document.getElementById('newTask').addEventListener('click',function(e){
    e.preventDefault();

    addTask();
});

const blastConfetti=()=>{
    confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 },
});
}