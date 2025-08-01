const input = document.getElementById("input");
const icon = document.getElementById("icon");
const passwordLength = document.getElementById("passwordlength");
const rangeValue = document.getElementById("rangeValue");
const includeUppercase = document.getElementById("includeUpperCase");
const includeLowercase = document.getElementById("includeLowerCase");
const includeNumbers = document.getElementById("includeNumbers");
const includeSymbols = document.getElementById("includeSymbols");

const generatebtn = document.getElementById("button");
const strengthText = document.getElementById("strengthText");

const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

generatebtn.addEventListener("click", () => {
  const length = +passwordLength.value;
  const hasUppercase = includeUppercase.checked;
  const hasLowercase = includeLowercase.checked;
  const hasNumbers = includeNumbers.checked;
  const hassymbols = includeSymbols.checked;

  if (!hasUppercase && !hasLowercase && !hasNumbers && !hassymbols) {
    alert(
      "Please select at least one character type (uppercase, lowercase, numbers, or symbols)."
    );
    return;
  }

  let characters = "";
  if (hasUppercase) {
    characters += uppercaseLetters;
  }
  if (hasLowercase) {
    characters += lowercaseLetters;
  }
  if (hasNumbers) {
    characters += numberCharacters;
  }
  if (hassymbols) {
    characters += symbolCharacters;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += characters[Math.floor(Math.random() * characters.length)];
  }
  
  passwordStrength(length);
  input.value = password;
});

icon.addEventListener('click',  copyToClip)
function passwordStrength(length) {
  const strengthBar = document.getElementById("strengthBar");
  if (length > 18) {
    strengthText.textContent = "Strong";
    strengthText.className = "text-green-600";
    strengthBar.className = "bg-green-500 h-3 rounded-full";
    strengthBar.setAttribute("style", "width: 100%");
  } else if (length > 12) {
    strengthText.textContent = "Medium";
    strengthText.className = "text-yellow-600";
    strengthBar.className = "bg-yellow-400 h-3 rounded-full";
    strengthBar.setAttribute("style", "width: 60%");
  } else {
    strengthText.textContent = "Weak";
    strengthText.className = "text-red-600";
    strengthBar.className = "bg-red-500 h-3 rounded-full";
    strengthBar.setAttribute("style", "width: 30%");
  }
}
passwordLength.addEventListener("input", () => {
    passwordLength.className = ""
  rangeValue.textContent = passwordLength.value;
});

function copyToClip(){
    if(input.value === ""){
        alert("Please generate your password first!")
        return;
    };
    navigator.clipboard
    .writeText(input.value)
    .then(alert("Successfully copied to ClipBoard"))
    .catch((error)=>console.log("Couldn't copy",error));

}
