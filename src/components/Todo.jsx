import { TextField, Button } from "@mui/material";
import React, { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { addDoc,collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase/setup.js";
import { data } from "react-router-dom";

function Todo() {

  const [task, setTask] = React.useState("");
  const [taskData, setTaskData] = React.useState([]);

  const addTask = async() => {
    const taskRef = collection(db, "Tasks");
    try {
      await addDoc(taskRef, {task: task});
      setTask("");
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  }
  const getTask = async() => {
    const taskRef = collection(db, "Tasks");
    try {
      const data = await getDocs(taskRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
      }))
      setTaskData(filteredData);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getTask();
  }, []);
  const updateTask = async(Id) => {
    const taskDoc = doc(db, "Tasks", Id);
    try {
      await updateDoc(taskDoc, {task: task});
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  }
  const deleteTask = async(Id) => {
    const taskDoc = doc(db, "Tasks", Id);
    try {
      await deleteDoc(taskDoc);
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  }

  const { logout } = useAuth0();

  return (
    <div>
      <Button onClick={()=>logout({logoutParams:{returnTo:window.location.origin}})} 
      sx={{ml:"15px", mt:"15px"}} variant="contained">Logout</Button>
      <div style={{position:"fixed", left:"40%", top:"30%"}}>
        <TextField variant="outlined" size="small" label="Task" onChange={(e)=> setTask(e.target.value)}/>
        <Button sx={{ml:"10px"}} variant="contained" size="medium" onClick={addTask}>Add</Button>
        {taskData.map((data) => (
        <>
          <li style={{marginTop:"30px"}}>{data.task}</li>
          <Button variant="outlined" color="success" onClick={() => updateTask(data.id)}>Update</Button>
          <Button variant="outlined" color="error" onClick={() => deleteTask(data.id)}>Delete</Button>
        </>  
        ))}
      </div>
      
    </div>
  );
}
export default Todo;