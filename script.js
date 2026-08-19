import fs from 'fs'

class Student{
    constructor(id, name, course, fees, marks ){
        this.id = id;
        this.name = name;
        this.course = course;
        this.fess = fees;
        this.marks = marks

        fs.writeFile('.\src\student.txt',[this.id|this.name|this.course|this.fees|this.marks],(err)=>{
            if(err){
                console.log(err);
                console.log(err.message);
                console.log(err.path);
                console.log(err.code)
                return;
            }
            console.log("data is created")
            
        })
    }
}

let stu1 = new Student("1","Kashish","MERN","15000","75");
console.log(stu1)
fs.writeFileSync('.\src\student.txt',"Student");
