/*
Problem : Reverse String

step 1 : To create a function
    Created a function called reverseString that takes a string as a parameter
Step 2:
    I created an Empty string to store the reversed characters
    initially its an empty 

step 3: 
     Start the loop from the last index of the string untill 0

step 4:
    in each itaration  add the current character to the new string

step 5:
  Return the result
  finally called the function
  example : reverseString("malayalam")
*/


const str = "hello";

function reverseString(str) {
  let reverseString = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverseString += str[i];
  }

  return reverseString;
}

console.log(reverseString("malayalam"));



