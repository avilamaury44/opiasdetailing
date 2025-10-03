
'use client';
import { useState } from 'react';
export const metadata = { title: "Contact — Opia's Detailing" };
export default function Contact(){
  const [sent,setSent]=useState(false);
  return (
    <div className="section">
      <h1>Contact</h1>
      <p>Text or book online. Use the form and we’ll text back.</p>
      {!sent ? (
      <form onSubmit={(e)=>{e.preventDefault();setSent(true)}}>
        <div className="row">
          <div><label>Name</label><input required/></div>
          <div><label>Phone</label><input required/></div>
        </div>
        <div className="row single">
          <div><label>Message</label><textarea rows={4}/></div>
        </div>
        <button className="btn">Send</button>
      </form>) : <div className="card">Thanks — we’ll reach out shortly.</div>}
    </div>
  );
}
