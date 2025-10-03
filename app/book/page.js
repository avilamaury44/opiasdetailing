
'use client';
import { useState } from 'react';

export default function Book(){
  const [count, setCount] = useState(0);
  return (
    <div style={{padding:'2rem'}}>
      <h1>Book Your Detail</h1>
      <p>Upload up to 6 photos and leave notes.</p>
      <input type="file" multiple accept="image/*" onChange={e => setCount(Math.min(e.target.files.length,6))}/>
      <p>{count} selected</p>
      <button>Submit</button>
    </div>
  )
}
