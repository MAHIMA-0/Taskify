import {useState} from 'react';

function Formpage(){
    const[tname,setTname]=useState("");
    const[category,setCategory]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();

        if(!tname){
            alert(`ENTER NAME`);
            return;
        }
        if(!category){
            alert(`SELECT A CATEGORY`);
            return;
        }
        
        const oodTasks=JSON.parse(localStorage.getItem("tasks")) || [];
        const duplicate=oodTasks.find((task)=>task.Task==tname);
        if(duplicate){
            alert(`ENTER NEW TASKS`);
            return;
        }

        const newTask={
            ID:Date.now(),
            Task:tname,
            Category:category,
            Done:false,
            Delete:false,
        };

        const oldTasks=JSON.parse(localStorage.getItem("tasks"))|| [];
        oldTasks.push(newTask);
        localStorage.setItem("tasks",JSON.stringify(oldTasks));
        setTname("");
        setCategory("");
        alert( `SUCCESSS`);
    }


    return(
        <>
        <h1>THIS IS FORMPAGE!!</h1>
        <form onSubmit={handleSubmit}>
            TASK:<input type="text" value={tname} onChange={(e)=>setTname(e.target.value)}/>
            CATEGORY:<select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option value="hard">H</option>
                <option value="medium">M</option>
                <option value="low">L</option>
            </select>
            <button type="submit">SUBMIT</button>

        </form>
        </>
    );
}
export default Formpage;