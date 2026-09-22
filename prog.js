// class Hello{
//     constructor()
//     {
//         console.log('Hello constructor')
//     }
// }
// let h = new Hello();
// let h1 = new Hello();
class Student{
    static fname = "vikas";
    static lname = "chaudhary";
    display(){
        console.log(Student.fname);
        console.log(Student.lname);
    }
}
// Student.display();
let s1 = new Student();
s1.display();