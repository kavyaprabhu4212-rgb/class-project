import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

const API_URL = `${BASE_URL}/api/students`;

//GET-GET all students
export const getStudents=async()=>
{
    const response= await axios.get(API_URL);
    return response.data;
};

//POST -Add student
export const addStudent=async(student)=>
{
    const response=await axios.post(API_URL,student,{withCredentials:true});
    return response.data;
};
//PUT-update student
export const updateStudent=async(id,student)=>
{
    const response=await axios.put(`${API_URL}/${id}`,student,{withCredentials:true});
    return response.data;
};
//DELETE-Delete student
export const deleteStudent=async(id)=>
{
    const response=await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

export const registerStudent = async (student) => {
    const response = await axios.post(`${API_URL}/register`,student,{withCredentials:true});
    return response.data;
}

// login student
export const loginStudent = async (student) => {
    const response = await axios.post(`${API_URL}/login`,student,
        {withCredentials:true});
   return response.data;
}
//Get student profile
export const getProfile=async()=>{
    const response =await axios.get('${API_URL}/profile',
        {withCredentials:true});
        return response.data;
    
}




