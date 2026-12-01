




// This is required for the test to function properly  
function calculateTax (amount){

    let taxvalue = amount*.10
    return amount - taxvalue}
    console.log(calculateTax(100))

function convertToUpperCase(text){
     return text.toUpperCase()
}console.log(convertToUpperCase("hello"))

function findMaximum(num1,num2){ if
       ( num1>num2)
    return num1 
    else return num2}console.log(findMaximum(10,1))
 
function isPalindrome(word){
    let reversedword = word.split("").reverse() .join("");
   
    return word === reversedword
}    
console.log(isPalindrome ("mom"))

function calculateDiscountPrice(originalPrice,discountPercentage){
    let discountamount = originalPrice *(discountPercentage/100)
    return originalPrice - discountamount
}console.log(calculateDiscountPrice(50,30))


