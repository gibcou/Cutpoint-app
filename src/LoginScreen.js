import React, { useState } from 'react';
import { C, USER_DB } from './data';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    setError("");
    if (!email || !password) { setError("Please enter your email and password."); return; }
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      const user = USER_DB.find(u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password);
      setLoading(false);
      if (user) {
        onLogin(user);
      } else {
        setError("Incorrect email or password. Please try again.");
      }
    }, 800);
  };

  return (
    <div style={{minHeight:"100vh",background:C.dark,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{fontSize:36,fontWeight:800,color:C.white,fontFamily:"Georgia,serif",letterSpacing:2,marginBottom:6}}>CUTPOINT</div>
      <div style={{fontSize:12,color:C.gold,marginBottom:48,letterSpacing:1}}>Web Infrastructure for the VFX Industry</div>

      <div style={{width:"100%",maxWidth:340}}>
        {/* Email */}
        <div style={{marginBottom:14}}>
          <div style={{fontSize:11,color:C.g500,fontWeight:600,marginBottom:6,letterSpacing:.5}}>EMAIL ADDRESS</div>
          <input
            value={email}
            onChange={e=>{setEmail(e.target.value);setError("");}}
            onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
            placeholder="you@studio.com"
            autoCapitalize="none"
            style={{width:"100%",background:"#1A1A1A",border:`1px solid ${error?"#CC2222":"#333"}`,borderRadius:8,padding:"12px 14px",fontSize:13,color:C.white,outline:"none",boxSizing:"border-box"}}
          />
        </div>

        {/* Password */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:11,color:C.g500,fontWeight:600,marginBottom:6,letterSpacing:.5}}>PASSWORD</div>
          <input
            type="password"
            value={password}
            onChange={e=>{setPassword(e.target.value);setError("");}}
            onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
            placeholder="••••••••"
            style={{width:"100%",background:"#1A1A1A",border:`1px solid ${error?"#CC2222":"#333"}`,borderRadius:8,padding:"12px 14px",fontSize:13,color:C.white,outline:"none",boxSizing:"border-box"}}
          />
        </div>

        {/* Error */}
        {error&&(
          <div style={{background:"#2A0A0A",border:"1px solid #CC2222",borderRadius:8,padding:"10px 14px",marginBottom:16}}>
            <div style={{fontSize:12,color:"#FF6666"}}>{error}</div>
          </div>
        )}

        {/* Sign In button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{width:"100%",background:loading?"#8B6914":C.gold,color:C.dark,border:"none",borderRadius:10,padding:"13px 0",fontSize:14,fontWeight:800,cursor:loading?"not-allowed":"pointer",letterSpacing:.5,transition:"background .2s"}}
        >
          {loading?"Signing in…":"Sign In to CutPoint"}
        </button>

        {/* Forgot password */}
        <div style={{textAlign:"center",marginTop:14}}>
          <span style={{fontSize:11,color:C.gold,cursor:"pointer"}} onClick={()=>setShowHint(!showHint)}>
            {showHint?"Hide demo credentials ↑":"Forgot password / Demo credentials →"}
          </span>
        </div>

        {/* Demo credentials hint — collapsible */}
        {showHint&&(
          <div style={{marginTop:14,background:"#111",border:"1px solid #333",borderRadius:10,padding:14}}>
            <div style={{fontSize:10,color:C.gold,fontWeight:700,letterSpacing:1,marginBottom:10,textTransform:"uppercase"}}>Demo Credentials</div>
            {[
              ["CEO / Admin","ceo@cutpointvfx.com","admin123","gold"],
              ["Employee (Alex)","alex@cutpointvfx.com","alex123","blue"],
              ["Employee (Maria)","maria@cutpointvfx.com","maria123","blue"],
              ["Client (Phosphene)","contact@phosphene.tv","client123","green"],
              ["Client (Zero VFX)","ep@zerovfx.com","client123","green"],
            ].map(([label,em,pw,col])=>(
              <div
                key={em}
                onClick={()=>{setEmail(em);setPassword(pw);setShowHint(false);setError("");}}
                style={{cursor:"pointer",padding:"8px 10px",borderRadius:6,marginBottom:4,background:"#1A1A1A",border:"1px solid #222"}}
              >
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontSize:11,fontWeight:700,color:col==="gold"?C.gold:col==="blue"?"#5B8FD4":"#5BC47A"}}>{label}</div>
                    <div style={{fontSize:10,color:C.g500,marginTop:1}}>{em}</div>
                  </div>
                  <div style={{fontSize:10,color:"#555",background:"#111",padding:"2px 8px",borderRadius:4}}>{pw}</div>
                </div>
              </div>
            ))}
            <div style={{fontSize:10,color:"#555",marginTop:8,textAlign:"center"}}>Tap any row to auto-fill credentials</div>
          </div>
        )}
      </div>
    </div>
  );
}
