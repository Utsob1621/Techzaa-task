function  findLargest(numbers){
  let max = [0];

for(let i = 1; i < numbers.length; i++){
  if(numbers[i] > max ){
    max = numbers[i]
  }
}

return max;

}


const result = findLargest([3, 7, 2, 10, 5]);


console.log(result);

// 

function reversArray(numbers){
  let reversed = [];

    for (let i = numbers.length -1 ; i >=0; i--){
       reversed.push(numbers[i]);
    }

    return reversed;

}



const result2 = reversArray([7, 8, 9, 0, ]);

console.log(result2);

// 

function sumAllElements(numbers){
    let sum = 0;

  for (let i = 0; i < numbers.length; i++){
      sum = sum + numbers[i];
 }

  return sum;

}



const result3 = sumAllElements([10, 20, 30]);
console.log(result3);

// 

function removeDuplicates(numbers){

  let unique = [];

  for(let i = 0; i < numbers.length; i++){
    if(!unique.includes(numbers[i])){
      unique.push(numbers[i])
    }
  }

 return unique;
}


const result4 = removeDuplicates([1, 2, 2, 3, 1, 4])

console.log(result4);

// 

function palindromeString(string){

  let lowerWord = string.toLowerCase();
  console.log(lowerWord);

  let palindrome = lowerWord.split("").reverse().join("");

  if(lowerWord === palindrome){
    return true;
  }
  else{
    false;
  }

}


const result5 = palindromeString("madam");
console.log(result5);

// 

function countVowels(string){
  let count = 0;
  const vowels = "aeiou";

    string = string.toLowerCase();

    for (let i = 0; i< string.length; i++){
      if(vowels.includes(string[i])){
        count++;
      }
    }

    return count;

}


const result6 = countVowels("Hello World");
console.log(result6);

// 

function capitalizeFirstLetter(string) {

    let firstLetter = string.charAt(0).toUpperCase();


    let secondLetters = string.slice(1);


    return firstLetter + secondLetters;
}


console.log(capitalizeFirstLetter("javascript"));
console.log(capitalizeFirstLetter("utsob saha"));


// 


function truncateString(string, number){

  
  let short = string.slice(0, number);

  return short + ""
}


const result7 = truncateString("Hello World", 5);
console.log(result7);

// 

function evenNumbers(numbers){
  let even = [];

  for(let i = 0; i < numbers.length; i++){
      if(numbers[i] % 2 === 0){
        console.log("Even number");
        even.push(numbers[i]);
      }

      else{
        console.log("Odd number")
      }
  }

  return even;
}


const result8 = evenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

console.log(result8)

// 

function getFactorial(numbers){
  let factorial= 1;

    for (let i = 1; i <= numbers; i++){
      factorial = factorial * i;
    }

    return factorial
}

const result9 = getFactorial(5);

console.log(result9);

// 

function celsiusToFahrenheit(celsius){
  let fahrenheit  = celsius * 9/5 + 32.

  return fahrenheit;
}


const result10 = celsiusToFahrenheit(27);
console.log(result10);

// 

function sumOfDigits(numbers){
    let sum = 0;
    let string = numbers.toString();

    for(let i = 0; i < string.length; i++){
      sum = sum + Number(string[i]);
    }

    return sum;
}


const result11 = sumOfDigits(1234)

console.log(result11);

// 

const sum = (a, b) => a + b;

const result12 = sum(5, 3);

console.log(result12);

// 

const utsob = {
  name : "utsob Saha",
  age : 23,
  job : "Jobless"
}


const {name, age} = utsob;

console.log(name, age);

// 

const name2 = "MD abumahid";


const Greeting = `Hello ${name}`;

console.log(Greeting);

// 

const array = [1, 2]


const newAraay = [...array , 3, 4]

console.log(newAraay);

// 

function defaultParameter (width, height = 1){  
  return width * height;
}


console.log(defaultParameter(5, 4))
console.log(defaultParameter(5));

// 

for(let i = 1; i <= 10; i++){
  console.log(i);
}

// 

function getGrade(score){

  if(score > 90){
    return "A";
  }

  else if(score > 80){
    return "B";
  }

  else{
    return "C";
  }
}

console.log(getGrade(75));
console.log(getGrade(85));
console.log(getGrade(95));

// 

let number = 100;

while (number % 7 !== 0){
  number++;
}

console.log(number);