let myForm = document.querySelector(".myForm")
let error = document.querySelector(".error")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let users = [
    {
        id: 646565,
        email: "bexa@gmail.com",
        password: "1234"
    },
    {
        id: 898974646,
        email: "jas@gmail.com",
        password: "4321"
    }
]

myForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let a = users.find(item=>item.email === email.value&&item.password===password.value)

    if(a){
        window.location.href = "./home.html"
    }else{
        error.textContent = "parol yoki email xato"
    }

    console.log(email.value);
    console.log(password.value)
    
})
