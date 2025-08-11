
"use server"

import sql from "./db"

export const insertData=async(name:string,age:number,email:string)=>{
 await sql `insert into students (name,age ,email) values(${name},${age},${email})`;
}


export const selectData=async()=>{
    const data=await sql `select *from students`;
    return data;
  
}


export const deleteData=async(sno:number)=>{
     await  sql `delete from students where sno=${sno}`; 
}



export const updateData = async (editName: string, editAge: number, editEmail: string, sno: number) => {
  await sql`UPDATE students SET name = ${editName}, age = ${editAge}, email = ${editEmail} WHERE sno = ${sno}`;}


 
export const selectStudentBySno = async (sno: number) => {
  if (!Number.isInteger(sno)) {
    console.error(`Invalid student number: ${sno}`);
    return null; 
  }
  const [student] = await sql`SELECT * FROM students WHERE sno = ${sno}`;
  return student || null;
};

