import React, { useState } from 'react'
import '../styles/PasswordGenerator.css'

const PasswordGenerator = () => {
    const [length, setLength] = useState(8);
    const[includeUppercase, setIncludeUppercase] = useState(true);
    const[includeLowercase, setIncludeLowercase] = useState(true);
    const[includeNumber, setIncludeNumber] = useState(true);
    const[includeSymbols, setIncludeSymbols] = useState(true);
    const[password, setPassword] = useState("");
    const generatePassword = () => {
        let charset = "";
        if(includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if(includeLowercase) charset+= "abcdefghijklmnopqrstuvwxyz";
        if(includeNumber) charset += "1234567890"
        if(includeSymbols) charset += "@$&";
        let newgeneratedPassword = ""
        for(let i=0;i<length;i++){
            const randomIndex = Math.floor(Math.random()*charset.length);
            newgeneratedPassword += charset[randomIndex];
        }
        setPassword(newgeneratedPassword);

    }
    const copypwd = () => {
        navigator.clipboard.writeText(password);
        alert("copied");
    }

  return (
    <div className='genPwd-container'>
<div className='password-generator'>
        <h2>Strong Password Generator</h2>
        <div className='input-group'>
            <label htmlFor='num'>Password Length:</label>
            <input type='number' id='num' value={length} onChange={(e)=>setLength(parseInt(e.target.value))}/>
        </div>
        <div className='checkbox-group'>
            <input type="checkbox" id='upper' checked={includeUppercase} onChange={(e)=>setIncludeUppercase(e.target.checked)}/>
            <label htmlFor='upper'>Include Uppercase</label>
        </div>
         <div className='checkbox-group'>
            <input type="checkbox" id='lower'checked={includeLowercase} onChange={(e)=>setIncludeLowercase(e.target.checked)}/>
            <label htmlFor='lower'>Include Lowercase</label>
        </div>
         <div className='checkbox-group'>
            <input type="checkbox" id='numbers' checked={includeNumber} onChange={(e)=>setIncludeNumber(e.target.checked)}/>
            <label htmlFor='numbers'>Include Numbers</label>
        </div>
         <div className='checkbox-group'>
            <input type="checkbox" id='symbol' checked={includeSymbols} onChange={(e)=>setIncludeSymbols(e.target.checked)}/>
            <label htmlFor='symbol'>Include Symbols</label>
        </div>
        <button className='generate-button' onClick={generatePassword}>Generate Password</button>
        <div className='generated-password'>
            <input type='text' readOnly value={password}/>
            <button className='copy-btn' onClick={copypwd}>Copy</button>
        </div>
    </div>
    </div>
  )
}

export default PasswordGenerator