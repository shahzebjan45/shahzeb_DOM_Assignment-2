// Task 1: Select Element by ID
const heading = document.getElementById('main-heading');
heading.textContent = " Element Selected by ID";
console.log(heading);

// Task 2: Select Elements by Tag Name
const paras = document.getElementsByTagName('p');
// We use [0] to select the very first paragraph found
paras[0].textContent = "First paragraph updated";
console.log(paras);

// Task 3: Select Elements by Class Name
const buttons = document.getElementsByClassName('my-btn');
// We use [1] to select the second button
buttons[1].textContent = "Click Me";
console.log(buttons);

// Task 4: Use querySelector
const qHeading = document.querySelector('h2'); // Selects the first h2
qHeading.style.color = "blue";
console.log(qHeading);

// Task 5: Use querySelectorAll
const listItems = document.querySelectorAll('li');
// We use a loop to change the color of ALL items
listItems.forEach(item => {
    item.style.color = "green";
});
console.log(listItems);

// Task 6: Change Style Using Selected Element
const styledPara = document.querySelector('.style-me');
styledPara.style.fontSize = "25px";
styledPara.style.color = "red";
styledPara.style.backgroundColor = "yellow";
console.log(styledPara);