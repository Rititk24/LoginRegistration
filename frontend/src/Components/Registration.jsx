import React ,{useState, useSyncExternalStore} from 'react'
import axios from 'axios';
function Registration(){
    const [name , setName]= useState('');
    const [phoneNo, SetPhoneNo]= useState('');
    const [address, setAddress]= useState('');
    
    const handleNameChange =(value)=>{
        setName(value);

    }
     const handlePhoneChange =(value)=>{
        SetPhoneNo(value);

    }
     const handleAddressChange =(value)=>{
        setAddress(value);
    }

    const handleSave= () =>{
        const data= {
            StdName:name,
            StdPhone:phoneNo,
            StdAddress:address,
            StdIsActive:1
        }
        const url="https://localhost:44361/api/Test/Registration"
        axios.post(url ,data).then((result) =>{
          alert(result.data);
        }).catch((error)=>
        {
            alert(error);
        })
    }
    return(
    <>
    <div>
        <h3>Student Registration</h3>
        <label>Student Name</label>
        <input type="text" id="stdname" onChange={(e) => handleNameChange(e.target.value)}/>
        <br></br>
        <label>Student Phone Number</label>
        <input type="number" id="stdphone" onChange={(e) => handlePhoneChange(e.target.value)}/>
        <br></br>
        <label>Student Address</label>
        <input type="text" id="stdaddress" onChange={(e) => handleAddressChange(e.target.value)}/>
        <br></br>
        <button onClick={() => handleSave()}>Submit</button>
      
    </div>
    </>
    )
    
}

export default Registration
