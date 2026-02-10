import React, { useState } from "react";
import axios from "axios";

const FormValComp = () => {
  const [user, setUser] = useState({
    fname: "",
    lname: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputchange = (event) => {
    const {name, value } = event.target;
    setUser({ ...user, [name]: value });
  };

  const check_data = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    
    if (user.fname === "" || user.lname==="" || user.password==="") {
      window.alert("Filling all the input field");
      setIsSubmitting(false);
      return false;
    }
    

    if (!user.fname.match("[a-zA-z]{2,15}")) {
    window.alert("First name should contains only character min2 and max 15");
    setIsSubmitting(false);
    return false;
  }
  if (!user.lname.match("[a-zA-z]{2,15}")) {
    window.alert("last name should contains only character min2 and max 15");
    setIsSubmitting(false);
    return false;
  }
  if (!user.password.match("[a-zA-z0-9!@#$%^&*]{8}")) {
    console.log(user.password)
    window.alert("password should contain 8 characters and assigned letters,numbers,symbols only");
    setIsSubmitting(false);
    return false;
  }

  // If validation passes, save to JSON server
  const userData = {
    id: Date.now().toString(), // Generate unique ID
    fname: user.fname,
    lname: user.lname,
    uid: `${user.fname.toLowerCase()}.${user.lname.toLowerCase()}@gmail.com`, // Generate email
    upassword: user.password
  };

  axios.post("http://localhost:8888/users", userData)
    .then((response) => {
      window.alert("User registered successfully!");
      console.log("User saved:", response.data);
      // Reset form after successful submission
      setUser({
        fname: "",
        lname: "",
        password: ""
      });
    })
    .catch((error) => {
      console.error("Error saving user:", error);
      window.alert("Error saving user. Please try again.");
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };
  return (
    <div>
      <h2>Form Validation</h2>
      <form onSubmit={check_data}>
        <input
          type="text"
          name="fname"
          onChange={inputchange}
          placeholder="enter first name"
          value={user.fname}
        />
        <input
          type="text"
          name="lname"
          onChange={inputchange}
          placeholder="enter last name"
          value={user.lname}
        />
        <input
          type="password"
          name="password"
          onChange={inputchange}
          placeholder="password"
          value={user.password}
        /><br></br>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default FormValComp;