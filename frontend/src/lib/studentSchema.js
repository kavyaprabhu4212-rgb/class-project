import {z} from "zod";
const clean=(text)=>text.replace(/[<>]/g,"");
const studentSchema=z.object({
name:z.coerce
.string()
.trim()
.min(3," must be 3 character")
.max(50,"Number is too long")
.regex(/^[A-Za-z .]+$/,"only letters,space and dot")
.transform(clean),

email:z
.string()
.trim()
.toLowerCase()
.email("Enter a vaild email"),

age:z.coerce
.number({message: "Age must be a number"})
.int("MUST WHOLE NUMBER")
.min(16, "Minimum age is 16")
.max(60, "Maximum age is 60"),

course:z.enum(["CSE","IT","ECE","MECH"],{
    message: "Select a course",

}),

});

export default studentSchema
