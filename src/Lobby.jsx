import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import Studio from './Studio.jsx'
import Content from "./Content.jsx"
function Lobby({session}){
    const[page,setPage]=useState("");
    const[selectEntry,setSelectEntry]=useState("");
    const [entries,setEntries]=useState([]);
    const [allEntries,setAllEntries]=useState([]);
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
    async function saveTags(newTags,entry){
            setLabelList([...new Set(entries.flatMap((entry)=>entry.tags))])
            const{data,error}=await db.from("userInfo")
            .update({tags:newTags})
            .eq("id",entry.id)
            .select();
            if(error||data.length==0){
                alert("標籤儲存失敗");
            }
            else{
                setSelectEntry(data[0]);
                const replace=(list)=>list.map((e)=>{
                    if(e.id==data[0].id){
                        return data[0];
                    }
                    else{
                        return e;
                    }
                })
                setEntries(replace(entries));
                setAllEntries(replace(allEntries));
                setLabelList([...new Set(replace(allEntries).flatMap((entry)=>entry.tags))])
            }
        }
    async function loadEntries(){
        setLoading(true);
        let query=db.from("userInfo").select("*").order("created_at",{ascending:false});
        const{data,error}=await query;

        if(error){
            alert("讀取失敗");
        }
        else{
            setAllEntries(data);
            setEntries(data);
            setLabelList([...new Set(data.flatMap((entry)=>entry.tags))])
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
        allEntries={allEntries}
        saveTags={saveTags}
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
        entries={entries}
        saveTags={saveTags}/>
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