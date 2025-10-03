
import { NextResponse } from 'next/server';

export async function POST(req){
  try{
    const body = await req.json();
    console.log('Intake submission', body); // extend to DB/Twilio later
    return NextResponse.json({ ok:true });
  }catch(e){
    return NextResponse.json({ ok:false, error: e.message }, { status: 500 });
  }
}
