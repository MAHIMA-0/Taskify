import {useState,useEffect} from 'react';

function Taskview(){

    const [tasks,setTasks]=useState([]);
    useEffect(()=>{
        const t=JSON.parse(localStorage.getItem("tasks")) || [];
        setTasks(t);

    },[]);

    const handleDelete=(ID)=>{
        const updatedTasks=tasks.filter((task)=>task.ID!==ID);
        setTasks(updatedTasks);
        localStorage.setItem("tasks",JSON.stringify(updatedTasks));
    }

    const handleDone=(ID)=>{
        const updatedTasks=tasks.map((task)=>(
            task.ID===ID ? {...task,Done:true}:task
        ));
        setTasks(updatedTasks);
        localStorage.setItem("tasks",JSON.stringify(updatedTasks));
    }

    const handleUndone=(ID)=>{
        const updatedTasks=tasks.map((task)=>(
            task.ID===ID ? {...task,Done:false}:task
        ));
        setTasks(updatedTasks);
        localStorage.setItem("tasks",JSON.stringify(updatedTasks));
    }

    return(
        <>
        <h1>ALL THE TASK ARE LISTED HERE!!</h1>
        <table>
            <thead>
                <tr>
                    <th>NAME:</th><th>Category</th><th>Done</th><th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map((task)=>(
                    <tr key={task.ID}>
                        <td>{task.Task}</td>
                        <td>{task.Category} </td>
                        <td>{task.Done ? "YES" : "NO" }
                            {task.Done ? (
                                <button onClick={()=>handleUndone(task.ID)}> MARK AS UNDONE</button>
                            ) : (
                                <button onClick={()=>handleDone(task.ID)}>MARK AS DONE</button>
                            )}
                        </td>
                        <td><button onClick={()=>handleDelete(task.ID)}>DELETE THIS TASK</button></td>
                    </tr>
                    
                ))}
            </tbody>
        </table>
        </>
    );
}
export default Taskview;