// console.log("muza")

////////////////////     CORE PACKAGE    /////////////////////
// packages (modules) come with node itself, does not need to install

// setTimeout(function() {
//     console.log("after 2 seconds");
// }, 2000);

// let number = 0;
// setInterval(function() {
//     console.log("clock:", number);
//     number++;
// }, 1000);

// const fs = require('fs');
// const data = fs.readFileSync("./input.txt", "utf8");
// console.log(data);

// fs.writeFileSync("./input.txt", "this is muza");






////////////////////     EXTERNAL PACKAGE    /////////////////////
// packages installed by npm -> npm install <name>

// const moment = require('moment');
// setInterval(() => {
//     const time = moment().format('hh-mm-ss');
//     console.log('time', time);
// }, 1000)


// const inquirer = require("inquirer").default;
// inquirer
//   .prompt([{ type: "input", name: "raqam", message: "raqamni kiring:" }])
//   .then((answer) => {
//     console.log('man kiritgan raqam', answer.raqam);
//   })
//   .catch((err) => console.log(err));


// const validator = require('validator');
// const test1 = validator.isEmail('itsmuuza@icloud.com');
// const test2 = validator.isEmail("itsmuuza@gmail.c");
// console.log('test:', test1); // true
// console.log('test2:', test2); // false
// console.log('isInt', validator.isInt('34')); // true
// console.log('isInt', validator.isInt('muza')); // false


// const {v4: uuidv4 } = require('uuid');
// const random = uuidv4();
// console.log('random', random);


const chalk = require('chalk').default;
const log = console.log;
log(chalk.blue('this') + ' is ' + chalk.red('MIT'));







////////////////////     FILE PACKAGE    ////////////////////////
