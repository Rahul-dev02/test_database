'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { updateData, selectStudentBySno } from '@/app/serverFunction';
import postgres from 'postgres';

export type Student = {
  name: string;
  age: number;
  email: string;
};

const Edit = ({ params }: { params: Promise<{ sno: string }> }) => {
  const { sno } = use(params); 
  const snoNum = Number(sno);

  const router = useRouter();
  const [data, setData] = useState<Student>({ name: '', age: 0, email: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!Number.isInteger(snoNum)) {
      console.error('Invalid student number in params:', sno);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
    const res = await selectStudentBySno(snoNum) as Student | null;
   if (res) setData(res);
      setLoading(false);
    };

    fetchData();
  }, [snoNum, sno]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: name === 'age' ? Number(value) : value });
  };

  const handleUpdate = async () => {
    if (!Number.isInteger(snoNum)) return;
    await updateData(data.name, data.age, data.email, snoNum);
    router.push('/');
  };

  return (
    <>
      <h2 className="m-5 bg-green-500 w-max">Edit Student</h2>
      <div className="flex justify-center items-center">
        {loading ? (
          <img src="/loading_logo.svg" alt="Loading..." width="100" height="100" />
        ) : data.name ? (
          <div className="m-4 p-4 border w-max rounded bg-gray-100 relative pb-11">
            <label>
              Name:
              <input type="text" name="name" value={data.name} onChange={handleChange}
               className="border p-1 w-full" />
            </label>
            <br />
            <label>
              Age:
              <input type="number" name="age" value={data.age} onChange={handleChange} 
              className="border p-1 w-full" />
            </label>
            <br />
            <label>
              Email:
              <input type="email" name="email" value={data.email} 
              onChange={handleChange} className="border p-1 w-full" />
            </label>
            <br />
            <button
              className="mt-4 bg-blue-500 text-white px-3 py-1 
              cursor-pointer rounded-b-md absolute left-4 bottom-1"
              onClick={() => router.push('/')}
            >
              Cancel
            </button>
            <input
              type="button"
              value="Update data"
              onClick={handleUpdate}
              className="mt-4 bg-blue-500 text-white px-3 py-1 
              cursor-pointer rounded-b-md absolute right-4 bottom-1"
            />
          </div>
        ) : (
          <p>No data found for ID = {sno}</p>
        )}
      </div>
    </>
  );
};

export default Edit;
