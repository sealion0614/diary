import { useState } from "react";
import {db} from "./supabaseClient.js"
import "./Studio.css"
import Markdown from "react-markdown"
function Content({setPage,page,selectEntry,setSelectEntry}){
    const [editTitle,setEditTitle]=useState("");
    const [editContent,setEditContent]=useState("");
    const [editing,setEditing]=useState(false);
    const [labels,setLabels]=useState([]); 
    async function handleSave(id){
        const{data,error}=await db.from("userInfo").update({title:editTitle,content:editContent,created_at:new Date().toISOString()}).eq("id",id).select();
        if(error){
            alert("編輯失敗");
            console.log(error);
        }
        else{
            alert("編輯成功");
            setSelectEntry(data[0]);
            setEditing(false);
        }
    }
    return(<>
    <button onClick={()=>{setPage("studio");loadEntries()}}>返回</button>
        
        {(editing==false)&&
        <div className="not-editing">
            <h2>{selectEntry.title}</h2>
            <small>最後編輯時間：{new Date(selectEntry.created_at).toLocaleString()}</small>
            <div className="content">
                <Markdown>{selectEntry.content}</Markdown>
            </div>
        </div>}

        {(editing==true)&&<div>
            <input onChange={(e)=>setEditTitle(e.target.value)} value={editTitle}></input>
            <textarea onChange={(e)=>setEditContent(e.target.value)}value={editContent}></textarea>
            <button onClick={()=>handleSave(selectEntry.id)}>儲存編輯</button>
            </div>}
        
        <div className="entry-btn">
            <button onClick={()=>setDeleteCheck(selectEntry)}>刪除</button>
            <button onClick={()=>{
                setEditing(!editing);
                setEditTitle(selectEntry.title);
                setEditContent(selectEntry.content);
            }}>{editing?"取消編輯":"編輯"}</button>
        </div>
    </>)
}
export default Content;