
// DOM ===> document object model to use more elements with the same class
// console.log(document.head);

// document.body.style.background = "red";

// document.body.innerHTML = "";

// document.title ="Kian";

// var x = document.links;
// for( i=0; i<x.length; i++){

//     x[i].style.color ="red";
// }

// document.getElementById("demo").style.color = "red";


// var y = document.getElementsByTagName("p");
// y[0].style.color= "green";

//    var x = document.getElementsByClassName("child") ;

//    for(var i=0; i<x.length; i++){
//  x[i].style.color ="red";


//    }

// query selector=> take the first element
// query selector all=> take all elements

// var x = document.querySelector("p:nth-of-type(2)");
// x.style.color= "red";

// parent node=> grandpa
// parent element => parent

// var x = document.querySelector(".demo");

// console.log(x.children);

// document.querySelector("#demo").addEventListener("click",getdata)
// // mousehover , mouseleave , click

// function getdata(event) {


//     event.target.style.color = "red";
//     // event.preventDefault();
// }

// var newElement = document.createElement("h4");

// newElement.id= "school";


// document.body.append(newElement);

function getdata(){

    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if(works=="") {

alert("Enter Value");
        return false;
    } else{

  var myli = document.createElement("li");
    myli.innerHTML= works;
    result.appendChild(myli);
document.querySelector("#works").value ="";
    return false;

    }
  
}

