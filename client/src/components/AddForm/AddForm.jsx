import {useEffect, useState} from 'react'
import style from "./AddForm.module.scss"

export default function AddForm() {
    let [title, setTitle] = useState("")
    let [date, setDate] = useState("")
    let [time, setTime] = useState("")
    let [color, setColor] = useState("")

    let [correct, setCorrect] = useState("")

    useEffect(()=>{
        setCorrect(false)
        if(title.length < 3){
            console.log("title is empty")
            return;
        } else if (date.length < 1){
            console.log("date is empty")
            return;
        }else if (time.length < 1){
            console.log("time is empty")
            return;
        }
        setCorrect(true);
    }, [title, date, time])
  return (
    <div className={style.wrapper}>
        <div className={style.inner}>
        <h1>Add new event</h1>
        <div className={style.item}>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" value={title} 
            onChange={(event)=>setTitle(event.target.value)}
            />
        </div>
        <div className={style.item}>
            <label htmlFor="title">Date</label>
            <input type="date" id="date" value={date}
            onChange={(event)=>setDate(event.target.value)}
            />
        </div>
        <div className={style.item}>
            <label htmlFor="title">Time</label>
            <input type="time" id="time" value={time}
            onChange={(event)=>setTime(event.target.value)}
            />
        </div>
        <div className={style.item}>
            <label htmlFor="title">Color</label>
            <input type="color" id="color" value={color}
            onChange={(event)=>setColor(event.target.value)}
            />
        </div>

        <button disabled={!correct}>Add</button>
        </div>
    </div>
  )
}
