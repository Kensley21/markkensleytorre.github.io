// const body =document.body
 //const div = document.createElement("div")

//body.append(div)

//const setNames=["Bob","Junior", "Kensley","Manila"]

 // console.log(setNames[setNames.length-1])
   // console.log("Welcome to Web Dev 101")

   //const firstNum = 120
   //const secNum = 500
   //function mySum( x, y){
    //return x+y
   //}
   //console.log(mySum(firstNum, secNum))

//const age=17

//IF ELSE
//if(age>=18){
 //   console.log("You Can Enter in the Cinema")
 //   }
//    else{
 //       console.log("You need to bring a Guardian")
//    }
// Start a for loop, initialize i = 0, run until i <= 100, and increment i by 1 each loop

//FOR LOOP
/*for (let i = 0; i <= 100; i++) {
  
  // Check if the current number i is odd (remainder when divided by 2 is not 0)
  if (i % 2 !== 0) {   
    
    // Print the odd number to the console
    console.log(i);
  }
}*/

/*
Shortcuts
x = x + 1 --> x++
x = x - 1 --> x--
x = x + 5 -->
__________
*/
//WHILE LOOP
/*let x = 0

while(x<=10){
    console.log(x)
    x++
}*/

//HTML DOM

//const body=document.body

//onst div=document.createElement("div")
//body.append(div)

//div.textContent="Hello Philippines"
//div.innerHTML="<strong> Hello Manila</strong>"// BASIC FRAMEWORK

//TO USE AS A HIGHER FRAMEWORKS MAKE A STRONG ELEMENTS
//const strong=document.createElement("strong")
//strong.innerText = "Hello World Philippines"
//div.append(strong)

//---------------------
//TO GET THE ELEMENT VIA ID
const div = document.querySelector('div')
const spanHi = document.querySelector('#hi')
const spanBye = document.querySelector('#bye')

spanBye.remove()
div.append(spanBye)





