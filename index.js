//
// const variables
//

const metersToFeetConversion = 3.181
const feetToMetersConversion = 0.3048
const listerToGallonsConversion = 0.2642
const gallonsToLitersConversion = 3.785
const kilogramToPoundConversion = 2.2046
const poundToKilogramConversion = 0.4536

//
// DOM elements
//
const convertBtn = document.getElementById('convert-btn')
const lengthOP = document.getElementById('length-output')
const volumeOP = document.getElementById('volume-output')
const massOP = document.getElementById('mass-output')
const userIP = document.getElementById('user-input')

//
// add event listener to the button
// do the validation here and if passed
// call the subsequent functions via a
// provided callback function
//
convertBtn.addEventListener('click', (event) => {
  event.preventDefault()

  // get the user input
  // converted to a number
  const userInput = Number(userIP.value)

  // perform the validation check
  if (userInput < 0 || isNaN(userInput)) {
    alert('Enter a valid and positive number!')
    userIP.value = ''
  } else {
    callConversions(userInput)
  }
})

function callConversions(userInput) {
  // process lengths
  convertLength(userInput)

  // process volume
  convertVolume(userInput)

  // process mass
  convertMass(userInput)
}

//
// conversion functions
//
function convertLength(val) {
  let metersResult = val * metersToFeetConversion
  let feetResult = val * feetToMetersConversion
  let lengthMessage = `${val} meters = ${metersResult.toFixed(
    3
  )} feet | ${val} feet = ${feetResult.toFixed(3)} meters`
  lengthOP.textContent = lengthMessage
}

function convertVolume(val) {
  let literResult = val * listerToGallonsConversion
  let gallonResult = val * gallonsToLitersConversion
  let volumeMessage = `${val} liters = ${literResult.toFixed(
    3
  )} gallons | ${val} gallons = ${gallonResult.toFixed(3)} liters`
  volumeOP.textContent = volumeMessage
}
function convertMass(val) {
  let kiloResult = val * kilogramToPoundConversion
  let poundResult = val * poundToKilogramConversion
  let massMessage = `${val} kilograms = ${kiloResult.toFixed(
    3
  )} pounds | ${val} pounds = ${poundResult.toFixed(3)} kilograms`
  massOP.textContent = massMessage
}
