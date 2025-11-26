let students = [
  {
    id: 1,
    name: "Nurane",
    surname: "Ismayilzade",
    age: 21,
    hobbies: ["music", "walking", "watchingfilm"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "cavid" },
      { id: 4, name: "alisa" },
    ],
    loginDetail: { username: "nurana21", password: "nunu123" },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: false,
    avgPoint: 88,
    salaryAZN: 144,
  },
  {
    id: 2,
    name: "Gizilgul",
    surname: "Allahverdiyeva",
    age: 20,
    hobbies: ["book", "writing code"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "babaxan" },
      { id: 4, name: "gulshen" },
    ],
    loginDetail: { username: "allahverdieva1", password: "salam123" },
    gender: "girl",
    boyfriendGirlfriend: true,
    fail: false,
    avgPoint: 70,
    salaryAZN: 100,
  },
  {
    id: 3,
    name: "Xanim",
    surname: "Nuriyeva",
    age: 21,
    hobbies: ["book", "music"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "hikmet" },
      { id: 4, name: "gulsen" },
    ],
    loginDetail: { username: "xanim123", password: "salamBaku" },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: false,
    avgPoint: 80,
    salaryAZN: 145,
  },
  {
    id: 4,
    name: "Minaya",
    surname: "Binnetova",
    age: 21,
    hobbies: ["book", "gaming", "movie", "music"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "anar" },
    ],
    loginDetail: { username: "binnetova", password: "hello123" },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: false,
    avgPoint: 90,
    salaryAZN: 142,
  },
  {
    id: 5,
    name: "Sabina",
    surname: "Hatamli",
    age: 21,
    hobbies: ["shopping", "listen to music"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "Mirvari" },
    ],
    loginDetail: { username: "sebine123", password: "salam123" },
    gender: "girl",
    boyfriendGirlfriend: true,
    fail: false,
    avgPoint: 81,
    salaryAZN: 146,
  },

  {
    id: 6,
    name: "Ləman",
    surname: "Şamilova",
    age: 20,
    hobbies: [
      "watching movies",
      "reading books",
      "painting",
      " walking",
      " listen to music",
    ],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
    ],
    loginDetail: { username: "lemanshamilova", password: "salamBaku" },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: false,
    avgPoint: 85.8,
    salaryAZN: 145,
  },
  {
    id: 7,
    name: "Narmin",
    surname: "Musayeva",
    age: 21,
    hobbies: ["book", "gaming", "painting", "walking"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "fidan" },
      { id: 4, name: "Irada" },
    ],
    loginDetail: {
      username: "narmin0",
      password: "narmin01",
    },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: false,
    avgPoint: 80,
    salaryAZN: 196,
  },

  {
    id: 8,
    name: "Fatima",
    surname: "Akhundzada",
    age: 20,
    hobbies: ["drawing", "sleeping"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "Valida" },
    ],
    loginDetail: { username: "aynur123", password: "salamBaku" },
    gender: "girl",
    boyfriendGirlfriend: true,
    fail: false,
    avgPoint: 76,
    salaryAZN: 100,
  },
  {
    id: 9,
    name: "Elmir",
    surname: "Huseynov",
    age: 21,
    hobbies: ["book", "ice skating", "Tennis", "Karting"],
    student: true,
    teacher: [
      { id: 1, name: "Gurban" },
      { id: 2, name: "Hajar" },
      { id: 3, name: "Morad" },
      { id: 4, name: "Fikrat" },
    ],
    loginDetail: { username: "huseynovelmirr", password: "maxverstappen" },
    gender: "man",
    boyfriendGirlfriend: false,
    fail: true,
    avgPoint: 76,
    salaryAZN: 120,
  },
  {
    id: 10,
    name: "Fidan",
    surname: "Rehimli",
    age: 21,
    hobbies: ["book", "gaming"],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "Turan" },
    ],
    loginDetail: { username: "fidan123", password: "fidanrahimli" },
    gender: "girl",
    boyfriendGirlfriend: true,
    fail: true,
    avgPoint: 75,
    salaryAZN: 98,
  },
  {
    id: 11,
    name: "Aynur",
    surname: "Aynurova",
    age: 20,
    hobbies: ["book", "gaming"],
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
    ],
    loginDetail: { username: "aynur123", password: "salamBaku" },
    gender: "girl",
    boyfriendGirlfriend: true,
    fail: true,
    avgPoint: 81,
    salaryAZN: 120,
  },

  {
    id: 12,
    name: "Elman",
    surname: "Muradov",
    age: 20,
    hobbies: [
      "book",
      "gaming",
      "sking",
      "wrestling",
      "swiming",
      "arguing about philosophy",
      "solving sudoku",
      "hiking",
      "walking",
    ],
    student: true,
    teacher: [
      { id: 1, name: "gurban" },
      { id: 2, name: "hajar" },
      { id: 3, name: "jale" },
      { id: 4, name: "akhmed" },
    ],
    loginDetail: { username: "elman17", password: "elman12345" },
    gender: "girl",
    boyfriendGirlfriend: false,
    fail: true,
    avgPoint: 76,
    salaryAZN: 100,
  },
];




// Bütün elementləri konsola yazın

// for(let student of students){
//     console.log(student)
// }

// Bütün tələbələrin adlarını konsola yazın
// ad: Qurban

// for(let student of students){
//     console.log(student.name)
// }

// Bütün tələbələrin adlarını və soyadlarını konsola yazın
// ad: Qurban, soyad: Qurbanzada

// for(let student of students){
//     console.log(student.name + " " +student.surname)
// }

// Kəsri olan tələbələrin ad və soyadını çapa verin

// for(let student of students){
//     if(student.fail == true){
//         console.log(student.name + " " +student.surname)
//     }
// }

// Ən çox hobbisi olan tələbənin ad və hobbilərini çapa verin

// for(let student of students){
//     if(student.hobbies.length != 0){
//         console.log(student.name)

//         for(hobbie of student.hobbies){
//             console.log(hobbie)
//         }
//         console.log("----------------")
//     }
// }

// Ortalaması ən böyük olan tələbənin ad və soyadını çapa verin

// let max = students[0].avgPoint
// let max_name = students[0].name
// let max_surname = students[0].surname
// for(let student of students){
//   if (student.avgPoint > max){
//     max = student.avgPoint
//     max_name = student.name
//     max_surname = student.surname
//   }
// }

// console.log(max , max_name,max_surname)


// Parolu ən uzun olan tələbənin username və adını çapa verin

// let max_pass = students[0].loginDetail.password.length
// let max_pname = students[0].name
// let max_uname = students[0].loginDetail.username

// for(student  of students){
//     if (student.loginDetail.password.length > max_pass){
//       max_pass = student.loginDetail.password.length
//       max_pname = student.name
//       max_uname = student.loginDetail.username
//     }
// }

// console.log(max_pass,max_pname,max_uname)

// boyfriend-i olan tələbələrin adlarını və username-lərini çapa verin

// for(let student of students){
//   if (student.boyfriendGirlfriend == true && student.gender == "girl"){
//     console.log(student.name , student.loginDetail.username)
//   }
// }

// yaşı 20 olan tələbələrin adlarını və müəllim adlarını çapa verin

// for(let student of students){
//   if (student.age == 20){
//     console.log(student.name)
//     console.log("muellimler:")
//     for(muellim of student.teacher){
//       console.log(muellim.name)
//     }
//     console.log("-------------")
//   }
// }

// Bütün tələbələrin təqaüdlərinin dollar ilə görünməsini təmin edin
// for (let student of students) {
//     student.scholarshipDollar = student.scholarship * dollarRate;
//     console.log(student.name, student.scholarshipDollar);
// }


// Müəllimlərin baş hərflərini böyük hərflə yazın
// for (let teacher of teachers) {
//     teacher.name = teacher.name[0].toUpperCase() + teacher.name.slice(1);
//     teacher.surname = teacher.surname[0].toUpperCase() + teacher.surname.slice(1);
//     console.log(teacher.name, teacher.surname);
// }


// let nums = "0123456789";

// Şifrəsində rəqəm olmayan tələbələri tapın
// for (let s of students) {

//     let hasDigit = false;

//     for (let ch of s.loginDetail.password) {
//         if (nums.includes(ch)) {
//             hasDigit = true;
//             break;
//         }
//     }

//     if (!hasDigit) {
//         console.log(s.name, s.loginDetail.username);
//     }
// }



// Qızların arasında id-si 3 olan müəllimlərin adını deyin
// for (let student of students) {
//     if (student.gender == "girl" && student.teacherId == 3) {
//         let teacher = teachers.find(t => t.id == 3);
//         console.log(student.name, teacher.name);
//     }
// }


// Tələbələrin adlarını və müəllim saylarını çapa verin
// for (let student of students) {
//     console.log(student.name, student.teacherIds.length);
// }


// Tələbələrin adlarını username və şifrələrindən ibarət yeni array yaradın
// let result = [];

// for (let student of students) {
//     result.push({
//         name: student.name,
//         username: student.loginDetail.username,
//         password: student.loginDetail.password
//     });
// }

// console.log(result);



// Müəllimlərin adlarından sonra müəllim sözünü əlavə edin. String metod istifadə edin
// for (let t of teachers) {
//     t.name = t.name.Concat(" müəllim");
//     console.log(t.name);
// }

// Hamının şifrəsinin əvvəlinə 3 ədəd boşluq əlavə edin. String metod istifadə edin
// for (let s of students) {
//     s.loginDetail.password = "   ".concat(s.loginDetail.password);
//     console.log(s.loginDetail.password);
// }

// Hamının şifrəsinin ilk 4 simvolu görsənsin yerdə qalanlar "*" ilə əvəz olunsun. String metod istifadə edin
// for (let s of students) {
//     let pass = s.loginDetail.password;
//     s.loginDetail.password = pass.slice(0,4) + "*"*(pass.length - 4);
//     console.log(s.loginDetail.password);
// }

// Hamının soyadının uzunluğu adının uzunluğu qədər olsun. String metod istifadə edin

// for (let s of students) {
//     s.surname = s.surname.padEnd(s.name.length, "*");
//     console.log(s.name, s.surname);
// }

// Bütün tələbələrin yaşlarının toplamı nə qədərdir
// let totalAge = 0;
// for (let s of students) {
//     totalAge += s.age;
// }
// console.log(totalAge);

// Bütün tələbələrin cəmi bal ortalaması nə qədərdir
// let totalAge = 0;
// for (let s of students) {
//     totalAge += s.age;
// }
// console.log(totalAge);


// "book" həvəsini olan tələbələrin siyahısını çap edin
// let total = 0;
// for (let s of students) {
//     total += s.avgPoint;
// }
// console.log(total / students.length);

// Tələbələrin yaş ortalaması nədir?
// for (let s of students) {
//     if (s.hobbies.includes("book")) {
//         console.log(s.name);
//     }
// }

// Hər bir tələbə üçün cinsiyət və yaşı göstərən bir obyekt yaradin
// let totalA = 0;
// for (let s of students) totalA += s.age;
// console.log(totalA / students.length);

// Bütün tələbələrin ad və soyadlarının uzunluqlarının cəmi hansıdır
// let list = [];

// for (let s of students) {
//     list.push({
//         gender: s.gender,
//         age: s.age
//     });
// }

// console.log(list);


// Tələbələrin adlarını tərsinə çevirin.

// let sum = 0;

// for (let s of students) {
//     sum += (s.name.length + s.surname.length);
// }

// console.log(sum);

// gamig" həvəsi olan tələbələrin array-ini yaradın
// for (let s of students) {
//     console.log(s.name.split("").reverse().join(""));
// }


// let gamingStudents = [];

// for (let s of students) {
//     if (s.hobbies.includes("gaming")) {
//         gamingStudents.push(s);
//     }
// }

// console.log(gamingStudents);


// Bütün tələbələrin hobbiləri olan array yaradın?
// let allHobbies = [];

// for (let s of students) {
//     allHobbies.push(...s.hobbies);
// }

// console.log(allHobbies);
