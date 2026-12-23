import { useState,useEffect } from "react";
import {db} from "./supabaseClient.js"
import "./Studio.css"
import Markdown from "react-markdown"
function Content({setPage,page,selectEntry,setSelectEntry,loadEntries,labelList,setLabelList,entries}){
    const [editTitle,setEditTitle]=useState("");
    const [editContent,setEditContent]=useState("");
    const [editing,setEditing]=useState(false);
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
    async function saveTags(newTags){
        setLabelList([...new Set(entries.flatMap((entry)=>entry.tags))])
        const{data,error}=await db.from("userInfo")
        .update({tags:newTags})
        .eq("id",selectEntry.id)
        .select();
        if(error||data.length==0){
            alert("標籤儲存失敗");
        }
        else{
            setSelectEntry(data[0]);
        }
    }
    useEffect(()=>{
        console.log(selectEntry.tags);
    },[selectEntry.tags])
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
        <div>
                {selectEntry.tags.map((e)=>{
                    return<div key={e}>
                        <p>{e}</p>
                        <button onClick={()=>{
                            saveTags(selectEntry.tags.filter((i)=>i!=e));
                        }}>x</button>
                    </div>
                })}
            </div>
        <div className="entry-btn">
            <button onClick={()=>setDeleteCheck(selectEntry)}>刪除</button>
            <button onClick={()=>{
                setEditing(!editing);
                setEditTitle(selectEntry.title);
                setEditContent(selectEntry.content);
            }}>{editing?"取消編輯":"編輯"}</button>
            <input list="label-options" onKeyDown={(e)=>{if(e.key=="Enter"){
                const newLabel=e.target.value;
                if(!selectEntry.tags.includes(newLabel)&&newLabel!=""){
                    saveTags([...selectEntry.tags,newLabel]);
                }
                e.target.value="";
            }}}/>
            <datalist id="label-options">
                {
                    labelList.filter((e)=>!selectEntry.tags.includes(e)).map((i)=>{
                        return <option value={i}></option>
                    })
                }
            </datalist>
        </div>
    </>)
}
export default Content;