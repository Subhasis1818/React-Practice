import { useState } from "react";

const Web=()=>{
    console.log("aPP RE-RENDERING");
    let [formData,setFormData] =useState({
            name:"",
            email:"",
            password:""
    });
    const handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData,[name]:value});

    }
    return(
        <div className="flex flex-col justify-center items-center h-screen w-screen">
            <form className="flex flex-col gap-5 p-3 h-60 w-60 border-4 rounded-xl">
                <input name="username" onChange={handleChange} className="border-2 p-1 rounded" type="text" placeholder="Enter username" />
                <input name="email" onChange={handleChange} className="border-2 p-1 rounded" type="email" placeholder="Enter email" />
                <input name="password" onChange={handleChange} className="border-2 p-1 rounded" type="password" placeholder="Enter the password" />
                <button className="bg-red-500">Submit</button>
            </form>
            <div>
                <h2>This is username:-{formData.username}</h2>
                <h2>This is Email:-{formData.email}</h2>
                <h2>This is password:-{formData.password}</h2>
            </div>
        </div>
    )
}
export default Web;