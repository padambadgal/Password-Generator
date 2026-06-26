const passGenerator = document.getElementById("password")
const generateBtn = document.getElementById("generateBtn")
const message = document.getElementById('message')
const copyBtn = document.getElementById('copyBtn')

const number= "123456789"
const lowerCase = "abcdefghijklmnopqrstuvwxyz"
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const sign = "!@#$%^&*?"

const allChars = number + lowerCase + upperCase + sign


function passwordGenerator(){
    let password = ""
    const length = 12

    for(let i = 0; i < length; i++){
        password +=allChars[Math.floor(Math.random() * 32)]
    }
    passGenerator.value = password
}
generateBtn.addEventListener("click", passwordGenerator);
copyBtn.addEventListener("click", ()=>{
    if(passGenerator.value == ""){
        message.innerText = "Please generate a password"
        message.classList.add('error')

    }
    else{
        password.select();
    message.innerText = "Copied Password to clipboard"
            // message.classList.add('error')

    // message.classList.add('message')
    // navigator.clipboard.writeText(password.value)
    }
})