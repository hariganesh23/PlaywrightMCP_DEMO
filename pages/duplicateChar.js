// how many words are the in the string 

const str = "Hello World, this is a test. please ignore punctuation. I love coding! amd this is a test.";
const wordCount = str.split(' ').length;
console.log(wordCount);

// regex 

const wordCount1 = str.split(/\s+/).length;
console.log(wordCount1);