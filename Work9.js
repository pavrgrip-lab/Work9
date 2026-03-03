//Создать произвольную кнопку.Создать массив произвольный больше 10 элементов и при нажатии на кнопку возвращать 5 элемент этого массива с выводом на странице
//1 задание
let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
let b = document.querySelector(".butBut");
let c = document.querySelector(".numNum");
b.onclick = function conclusion () {
    let d = a[4];
     return c.innerHTML = d;

}


//Создать еще одну кнопку и массив из которого нужно вывести все четные числа (для перебора используйте массив)
//2 Задание

let q = [1,2,3,4,5,6,7,8,9,10];
let w = document.querySelector(".butBut2");
let e = document.querySelector(".numNum2");
w.onclick = function conclusion () {
    let f = q.filter (function (typ) {
     return typ % 2 == 0 
    });
    e.innerHTML = f ;

}
// 3 Задание с нечетными числами тоже самое что во второй задаче 

let z = [1,2,3,4,5,6,7,8,9,10];
let x = document.querySelector(".butBut3");
let v = document.querySelector(".numNum3");
x.onclick = function conclusion () {
    let g = z.filter (function (sot) {
     return sot % 2 !== 0 ;
    });
    v.innerHTML = g ;

}

// 4 Задача Создать двумерный массив, создать кнопку, чтобы по клику вывести все элементы вложенного массива в обратном порядке

let i = [
    [9,10,11,12],
    [5,6,7,8],
    [1,2,3,4]
]
let o = document.querySelector(".butBut4");
let p = document.querySelector(".numNum4");
o.onclick = function conclusion () {
    let j = i.reverse();
    p.innerHTML = j ;

}
