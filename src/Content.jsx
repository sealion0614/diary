import { useState } from "react";
import {db} from "./supabaseClient.js"
import "./Calender.css"
import Markdown from "react-markdown"
function Content({setPage,page,selectEntry}){
    return(<>
        <h2>{selectEntry.title}</h2>
        <small>最後編輯時間：{new Date(selectEntry.created_at).toLocaleString()}</small>
        <div className="content">
            <Markdown>{selectEntry.content}</Markdown>
        </div>
        <div className="entry-btn">
            <button onClick={()=>setDeleteCheck(selectEntry)}>刪除</button>
            <button onClick={()=>{
                setEdit(selectEntry);
                setEditContent(selectEntry.content);
                setEditTitle(selectEntry.title);
            }}>編輯</button>
        </div>
        <button onClick={()=>{setPage("studio")}}>返回</button>
    </>)
}
export default Content;