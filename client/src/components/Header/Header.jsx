import React from 'react'
import style from "./Header.module.scss"
import { MdCalendarMonth } from "react-icons/md";
import { TbCalendarWeek } from "react-icons/tb";
import { FaCalendarDay } from "react-icons/fa6";

export default function Header() {
  return (
    <header className={style.wrapper}>
      <h2>Calendar</h2>
      <nav>
        <a href="">
            <MdCalendarMonth />
            <span>Month</span>
            </a>
        <a href="">
            <TbCalendarWeek />
            <span>Week</span>
            </a>
        <a href="">
            <FaCalendarDay />
            <span>Day</span>
            </a>
      </nav>
    </header>
  )
}
