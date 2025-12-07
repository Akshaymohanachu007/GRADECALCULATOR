
function CalculateGrade(){


    let s1 = Number(prompt("Enter mark of Physics: "));
    let s2 = Number(prompt("Enter mark of Chemistry: "));
    let s3 = Number(prompt("Enter mark of Mathamatics: "));
    let s4 = Number(prompt("Enter mark of Biology: "));
    let s5 = Number(prompt("Enter mark of English: "));

    let Total = s1 + s2 + s3 + s4 + s5 ;

    let Average= Total/5;

    let Grade = "";

    if(Average>=90){
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"A+")
    }
    else if(Average>=80 && Average<=89){
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"A")
    }
    else if(Average>=70 && Average<=79){
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"B")
    }
    else if(Average>=60 && Average<=69){
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"C")
    }
    else if(Average>=50 && Average<=59){
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"D")
    }
    else{
        alert("Total Marks: "+Total + " Average: "+Average+"  grade: "+"F")
    }


}