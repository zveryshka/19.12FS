import React from 'react'
import Header from './components/Header/Header'
import Month from './components/Month/Month'
import Footer from './components/Footer/Footer'
import AddForm from './components/AddForm/AddForm'

export default function App() {
  return (
    <>
      <Header/>
      <main style={{flexGrow: 1}}>
        <Month/>
        <AddForm/>
      </main>
      <Footer/>
    </>
  )
}
