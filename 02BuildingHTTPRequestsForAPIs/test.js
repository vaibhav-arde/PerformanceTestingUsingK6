
let croco = [
    {
        "id": 1,
        "name": "Bert",
        "sex": "M",
        "date-of-birth": "2010-06-27",
        "age": 14
    },
    {
        "id": 2,
        "name": "Ed",
        "sex": "M",
        "date-of-birth": "1995-02-27",
        "age": 30
    },
    {
        "id": 3,
        "name": "Lyle the Crocodile",
        "sex": "M",
        "date-of-birth": "1985-03-03",
        "age": 40
    }
]

// let newCroco = croco
let dob = croco[0]['date-of-birth']

console.log("dob", dob)

if(croco.includes("ED")){
    console.log("True")
}else{
    console.log("False")
}