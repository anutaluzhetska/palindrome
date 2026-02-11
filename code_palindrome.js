function isPalindrome(word) {
    const normalizedWord = word.toLowerCase();
    const length = normalizedWord.length;

    
    for (let i = 0; i < length / 2; i++) {
        
        if (normalizedWord[i] !== normalizedWord[length - 1 - i]) {
            return false; 
        }
    }

    return true; 
}

console.log(`'radar' is palindrome? ${isPalindrome('Radar')}`);
console.log(`'hello' is palindrome? ${isPalindrome('hello')}`);
