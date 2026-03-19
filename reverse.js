// 1. Reverse a String  
var sentence = "hello";
let reverse = "";

for (var i = sentence.length -1; i >= 0; i--){
    reverse += sentence[i];
}

console.log(reverse);

// 2. Count Vowels

 function countVowles(sentence){
    var count = 0;
    for (var i = 0; i < sentence.length; i++){
        if (sentence[i] == "a" || sentence[i] == "e" || sentence[i] == "i" || sentence[i] == "u" || sentence[i] == "o"){
            count++;
        }
    }
    return count;
}

console.log(countVowles("hello"));

// 3. Check Palindrome 

function check (sentence){
    var reverse = "";
    for (var i = sentence.length-1; i >= 0; i--){
        reverse += sentence[i];
    }

    if (sentence == reverse){
        return true;
    }
    return false;
}


console.log(check("madamkkk"));

// 4. Longest Word in a Sentence 

function getLongWord (sentence){
    var array = sentence.split(" ");
    var word = "";
    for (var i = 0; i < array.length-1; i++){
        if (array[i].length > array[i+1].length){
            word = array[i];
        } else {
            word = array[i+1];
        }
    }
    return word;
}

console.log(getLongWord("I love solving algorithms"));
