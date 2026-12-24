import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import NewEntry from "./NewEntry.jsx"
import Entries from "./Entries.jsx"
import "./Studio.css"
function Studio({setPage,page,setSelectEntry,entries,setEntries,edit,setEdit,showCreateNew,setShowCreateNew,loadEntries,loading,labelList,havingLabel}){
    useEffect(()=>{
        loadEntries();
    },[]);
    return(
    <>
    <button onClick={()=>setPage("Lobby")}>回到大廳</button>
    <button onClick={()=>setShowCreateNew(true)}>建立文章</button>
    {/* {loading&&<p>載入中，請稍等</p>} */}
    {!havingLabel&&!loading&&<p>沒有帶有此標籤的文章</p>}
    {showCreateNew&&<NewEntry loadEntries={loadEntries} setShowCreateNew={setShowCreateNew}/>}
    {<input list="label-checker" onKeyDown={(e)=>{
        if(e.key=="Enter"){
            loadEntries(e.target.value);
            e.target.value="";
        }
    }}/>}
    <datalist id="label-checker">
        {labelList.map((e)=>{
            return <option key={e} value={e}></option>;
        })}
    </datalist>
    {labelList.map((i)=>{
            return <button key={i} onClick={()=>{
                loadEntries(i);
            }}>{i}</button>
        })}
    {entries.map((entry)=>(
        <Entries key={entry.id} entry={entry} loadEntries={loadEntries} setPage={setPage} page={page} setSelectEntry={setSelectEntry}/>
    ))}
    </>
    )
}
export default Studio;