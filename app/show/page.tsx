"use client"
import { useState,useEffect, use } from "react";
import { selectData,deleteData } from "../serverFunction";
import postgres from "postgres";
import Link from "next/link";
type User={
        sno:number
        name: string
        age: number
        email: string
}
const Show=()=>{
    const [users,setUsers]=useState<postgres.Row[]>([]);
      useEffect(()=>{
        const getUsers=async()=>{
            const data=await selectData(); 
            setUsers(data)
         }
        getUsers();
      },[])

    //   const handleDelete = async (sno: number) => {
    //     await deleteData(sno); // delete in DB
    //     setUsers((prev) => prev.filter((u) => u.sno !== sno)); 
    // };

    const handleDelete = async (sno: number) => {
    await deleteData(sno);
    const data = await selectData(); 
    setUsers(data);
}

    return(
        <>
         <h3 className="m-5 bg-green-500 w-max" > Show DATA</h3>
         {
            users.map(user=>{return(
                <div key={user.sno} className="box relative">
                 <h3>Name:{user.name}</h3>
                 <p>
                   Age: {user.age}<br/>
                   Email: {user.email}
                 </p>

                 <input type="button" value="x"
                 className="text-red-700 absolute top-0 right-2" 
                 onClick={()=> handleDelete(user.sno)} />
               <Link href={"/edit/"+user.sno} className="text-blue-500 absolute right-3">edit</Link>
                </div>
            )})
         }

        </>
    )
}
export default Show;