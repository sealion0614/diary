import {useState}from "react"
import {db} from "./supabaseClient.js"
import "./Studio.css"

function Entries({entry,setEdit,setEditTitle,setEditContent,loadEntries,setSelectEntry,setPage,labelList,saveTags}){
    const[deleteCheck,setDeleteCheck]=useState(null);
    const[checked,setChecked]=useState(false);
    async function handleDelete(id){
        setDeleteCheck(null);
        const{error}=await db.from("userInfo").delete().eq("id",id);
        if(error){
            alert("刪除失敗");
            console.log(error);
        }
        else{
            alert("刪除成功");
            loadEntries();
        }
    }
    return(
    <>
        <div key={entry.id} className="entry">
            <h2>{entry.title}</h2>
            <small>最後編輯時間：{new Date(entry.created_at).toLocaleString()}</small>
            <div  className="label" >
                {entry.tags.map((e)=>{
                return <div key={e}>
                    <p style={{display:"inline"}}>{e}</p>
                    <button onClick={()=>{
                        saveTags(entry.tags.filter((i)=>i!=e),entry)
                        console.log(entry.tags)
                    }}>x</button>
                </div>
            })}
            </div>
            <button onClick={()=>{setSelectEntry(entry);setPage("content");}}>展開文章</button>

            <div className="entry-btn">
                <button onClick={()=>setDeleteCheck(entry)}>刪除</button>
            </div>
        </div>
        {deleteCheck&&
        <div className="show-comfirm">
            <label>
                <input type="checkbox" checked={checked} onChange={(e)=>setChecked(e.target.checked)}/>
                確定要刪除{deleteCheck.title}嗎?
            </label>
            <button disabled={!checked} onClick={()=>handleDelete(deleteCheck.id)}>確定刪除</button>
            <button onClick={()=>setDeleteCheck(null)}>取消</button>
        </div>}
    </>
    )
}
export default Entries;

