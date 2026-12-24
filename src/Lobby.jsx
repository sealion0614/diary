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
    const [labelList,setLabelList]=useState([]);
    const [loading,setLoading]=useState("false");
    const [havingLabel,setHavingLabel]=useState(false);
    async function handleSignOut(){
        const {error}=await db.auth.signOut();
        if(error){
            alert("登出失敗");
        }
    }
    async function loadEntries(lb){
        setLoading(true);
        let query=db.from("userInfo").select("*").order("created_at",{ascending:false});
        if(lb){
            query=query.contains("tags",[lb]);
        }
        const{data,error}=await query;
        if(error){
            alert("讀取失敗");
        }
        else{
            if(data.length==0){
                setHavingLabel(false);
                console.log("沒有帶此標籤的文章");
            }
            else if(data.length>0){
                setHavingLabel(true);
            }
            setEntries(data);
            if(!lb){
                setLabelList([...new Set(data.flatMap((entry)=>entry.tags))])
            }
            console.log(data);
        }
        setLoading(false);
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
        loadEntries={loadEntries}
        loading={loading}
        labelList={labelList}
        havingLabel={havingLabel}
         />
    }
    else if(page=="content"){
        return<Content 
        setPage={setPage} 
        page={page} 
        selectEntry={selectEntry} 
        setSelectEntry={setSelectEntry}
        loadEntries={loadEntries}
        labelList={labelList}
        setLabelList={setLabelList}
        entries={entries}/>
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