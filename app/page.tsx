'use client';
import { useState } from 'react';

export default function Page() {
  const [count,setCount]=useState(2);
  return (
    <main style={{padding:24,fontFamily:'Arial',background:'#111',minHeight:'100vh',color:'white'}}>
      <h1 style={{color:'#facc15'}}>Villbek Operatív</h1>
      <p>Valódi Next.js projekt GitHub / Vercel deployhoz.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:12,maxWidth:600}}>
        <Card title="Nyitott rendelések" value={count}/>
        <Card title="Elérhető dolgozó" value={3}/>
      </div>
      <button onClick={()=>setCount(count+1)} style={{marginTop:20,padding:'10px 16px'}}>Teszt gomb</button>
    </main>
  )
}
function Card({title,value}:{title:string,value:number}){
 return <div style={{background:'#222',padding:16,borderRadius:12}}><div>{title}</div><strong style={{fontSize:28}}>{value}</strong></div>
}
