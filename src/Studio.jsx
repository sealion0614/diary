import{db}from './supabaseClient.js'
import {useState,useEffect} from "react"
import NewEntry from "./NewEntry.jsx"
import Entries from "./Entries.jsx"
import "./Studio.css"
function Studio({setPage,page,setSelectEntry,entries,setEntries,edit,setEdit,showCreateNew,setShowCreateNew,loadEntries,loading,labelList,havingLabel,allEntries,saveTags}){
    useEffect(()=>{
        loadEntries();
    },[]);
    return(
    <>
    <button onClick={()=>setPage("Lobby")}>回到大廳</button>
    <button onClick={()=>setShowCreateNew(true)}>建立文章</button>
    <button onClick={()=>loadEntries()}>重置工作室</button>
    {/* {loading&&<p>載入中，請稍等</p>} */}
    {showCreateNew&&<NewEntry loadEntries={loadEntries} setShowCreateNew={setShowCreateNew}/>}

    <input list="label-checker" placeholder='輸入你想搜尋的關鍵字' onKeyDown={(e)=>{
        if(e.key=="Enter"){
            const kw=e.target.value.trim().toLowerCase();
            const lbList=allEntries.filter((entry)=>{
                return entry.tags.join(" ").includes(kw);
            })
            const ttList=allEntries.filter((entry)=>{
                return entry.title.includes(kw);
            })
            const ctList=allEntries.filter((entry)=>{
                return entry.content.includes(kw);
            })
            const hvList=allEntries.filter((entry)=>{
                const text=entry.title+" "+entry.content+" "+entry.tags.join(" ");
                return [...kw].some((e)=>{return text.includes(e)})
            })
            setEntries([...new Set([...lbList,...ttList,...ctList,...hvList])]);
            e.target.value="";
        }
    }}/>
    <datalist id="label-checker">
        {labelList.map((e)=>{
            return <option key={e} value={e}></option>;
        })}
    </datalist>
    {labelList.map((i)=>{
            return <button key={i} onClick={()=>{
                setEntries(allEntries.filter((e)=>{
                    return e.tags.includes(i);
                }))
            }}>{i}</button>
        })}
    {entries.map((entry)=>(
        <Entries key={entry.id} entry={entry} loadEntries={loadEntries} setPage={setPage} page={page} setSelectEntry={setSelectEntry} labelList={labelList} saveTags={saveTags}/>
    ))}
    </>
    )
}
export default Studio;