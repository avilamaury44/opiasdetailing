
'use client';
import { useState } from 'react';

export default function Book() {
  const [form, setForm] = useState({
    name:'', phone:'', email:'',
    vehicle:'', color:'', address:'',
    service:'Quick Refresh',
    notes:'', petHair:false, heavySoil:false, odor:false
  });
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState('');

  const limitFiles = (fileList) => setFiles(Array.from(fileList).slice(0,6));

  const submit = async (e) => {
    e.preventDefault();
    setStatus('Submitting…');
    try{
      const body = { ...form, files: files.map(f=>({name:f.name,size:f.size,type:f.type})) };
      const res = await fetch('/api/intake', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
      const j = await res.json();
      setStatus(j.ok ? 'Submitted! We’ll text you soon.' : 'Something went wrong.');
    }catch(err){ console.error(err); setStatus('Network error'); }
  };

  return (
    <div className="section">
      <h1>Book Your Detail</h1>
      <p>Pay in person. You’ll receive SMS confirmation & reminders (once enabled).</p>

      <div className="grid">
        <div className="card">
          <h3>Fastest: Book via Embed</h3>
          <p>Use our live calendar to pick a time:</p>
          <div className="note">
            {/* Replace this with your Acuity/Calendly embed code */}
            <div dangerouslySetInnerHTML={{__html: `<!-- EMBED CODE HERE -->`}} />
          </div>
        </div>

        <div className="card">
          <h3>Or send details (we’ll confirm by text)</h3>
          <form onSubmit={submit}>
            <div className="row">
              <div><label>Name</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
              <div><label>Phone</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/></div>
            </div>
            <div className="row">
              <div><label>Email</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div>
              <div><label>Address / Access Notes</label><input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></div>
            </div>
            <div className="row">
              <div><label>Vehicle (Year/Make/Model)</label><input value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})}/></div>
              <div><label>Color</label><input value={form.color} onChange={e=>setForm({...form,color:e.target.value})}/></div>
            </div>
            <div className="row">
              <div>
                <label>Service</label>
                <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                  <option>Quick Refresh</option>
                  <option>Interior Refresh Only</option>
                  <option>Complete Detail (Standard)</option>
                  <option>Full Interior + Full Exterior (Mid‑Premium)</option>
                  <option>Ceramic Protection (1–2 yr)</option>
                  <option>Paint Correction / Show‑Car Grade</option>
                </select>
              </div>
              <div>
                <label>Photos (up to 6)</label>
                <input type="file" accept="image/*" multiple onChange={e=>limitFiles(e.target.files)}/>
                <small>{files.length} selected</small>
              </div>
            </div>
            <div className="row single">
              <div><label>Notes / Concerns</label><textarea rows={4} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></div>
            </div>
            <div className="tags" style={{margin:'8px 0'}}>
              <label><input type="checkbox" checked={form.petHair} onChange={e=>setForm({...form,petHair:e.target.checked})}/> Pet hair</label>
              <label><input type="checkbox" checked={form.heavySoil} onChange={e=>setForm({...form,heavySoil:e.target.checked})}/> Heavy soil</label>
              <label><input type="checkbox" checked={form.odor} onChange={e=>setForm({...form,odor:e.target.checked})}/> Odor</label>
            </div>
            <button className="btn" type="submit">Send</button>
            <div style={{marginTop:8}}>{status}</div>
            <small className="mono">We’ll text to confirm and add you to the calendar.</small>
          </form>
        </div>
      </div>
    </div>
  );
}
