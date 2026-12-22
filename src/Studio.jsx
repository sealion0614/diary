import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import NewEntry from "./NewEntry.jsx"
import Entries from "./Entries.jsx"
import "./Studio.css"
function Studio({setPage,page,setSelectEntry,entries,setEntries,edit,setEdit,showCreateNew,setShowCreateNew,loadEntries}){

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
export default Studio;