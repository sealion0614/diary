import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import NewEntry from "./NewEntry.jsx"
import Entries from "./Entries.jsx"
import EditEntry from "./EditEntry.jsx"
import "./Calender.css"
function Calender({setPage,page,setSelectEntry}){
    const [entries,setEntries]=useState([]);
    const [edit,setEdit]=useState(null);
    const [showCreateNew,setShowCreateNew]=useState(false);

    async function loadEntries(){
        const{data,error}=await db.from("userInfo").select("*").order("created_at",{ascending:false});
        if(error){
            alert("讀取失敗");
        }
        else{
            setEntries(data);
            console.log(data);
        }
    }
    useEffect(()=>{
        loadEntries();
    },[]);
    return(
    <>
    <button onClick={()=>setPage("Lobby")}>回到大廳</button>
    <button onClick={()=>setShowCreateNew(true)}>建立文章</button>
    {showCreateNew&&<NewEntry loadEntries={loadEntries} setShowCreateNew={setShowCreateNew}/>}
    
    {entries.map((entry)=>(
        <Entries key={entry.id} entry={entry} loadEntries={loadEntries} setPage={setPage} page={page} setSelectEntry={setSelectEntry}/>
    ))}
    </>
    )
}
export default Calender;