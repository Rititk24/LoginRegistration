import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [name, setName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");

  const handleNameChange = (value) => {
    setName(value);
  };

  const handlePhoneChange = (value) => {
    setPhoneNo(value);
  };

  const handleSave = () => {
    const data = {
      StdName: name,
      StdPhone: phoneNo,
    };
    const url = "https://localhost:44361/api/Test/Login";
    axios
      .post(url, data)
      .then((result) => {
        alert(result.data);
      })
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <div>
      <label>Enter Name</label>
      <input
        type="text"
        id="stdname"
        onChange={(e) => handleNameChange(e.target.value)}
      />
      <br />
      <br />
      <label>Enter Phone</label>
      <input
        type="number"
        id="stdphone"
        onChange={(e) => handlePhoneChange(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleSave}>Login</button>
    </div>
  );
};

export default Login;
