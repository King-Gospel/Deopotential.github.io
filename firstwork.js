// let myName='Gospel';
// let myAge=25;
// console.log(myAge);

// console.log('I am ' + myAge + 'years old');

// let score=2.5;
// let isset=false;
// let color=['red', 'blue'];
// console.log(score, isset, color)
// console.log(Math.round(score))
// console.log(`${myName} is ${myAge} years old`)

// let b = 5;
// let c = 2;
// console.log(b<=c);

// let a = 5;
// let d = 2;
// console.log(a<=2 || d==="2")

// let a = 10;
// let b = 20;
// let c = "10";
// let d = null;
// let e = false;
// if (condition) {
//     alert('yes');
// } else{
//    alert('no');
// }

let age = prompt("Enter your score");
console.log(age);
if (age < 15) {
    window.location.href="cwork1.html"
} else if(age >=15 && age <= 25){
    window.location.href="cwork.html"
}else if(age >=26 && age <=31){
    window.location.href="Classwork.html"
}else{
    alert("You're not allowed here!!")
}