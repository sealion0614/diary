import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import Studio from './Studio.jsx'
import Content from "./Content.jsx"
function Lobby({session}){
    const[page,setPage]=useState("");
    const[selectEntry,setSelectEntry]=useState("");
    const [entries,setEntries]=useState([]);
    const [edit,setEdit]=useState(null);
    const [showCreateNew,setShowCreateNew]=useState(false);
    async function handleSignOut(){
        const {error}=await db.auth.signOut();
        if(error){
            alert("登出失敗");
        }
    }
    if(page=="studio"){
        return<Studio 
        setPage={setPage} 
        page={page} 
        setSelectEntry={setSelectEntry}
        entries={entries}
        setEntries={setEntries}
        edit={edit}
        setEdit={setEdit}
        showCreateNew={showCreateNew}
        setShowCreateNew={setShowCreateNew}
         />
    }
    else if(page=="content"){
        return<Content 
        setPage={setPage} 
        page={page} 
        selectEntry={selectEntry} 
        setSelectEntry={setSelectEntry}/>
    }
    else{
        return(
            <>
            <h1>這是{session.user.email}的日誌</h1>
            <button onClick={handleSignOut}>登出</button>
            <button>公開頁面</button>
            <button onClick={()=>setPage("studio")}>我的工作室</button>
            </>
        )
    }
}
export default Lobby;