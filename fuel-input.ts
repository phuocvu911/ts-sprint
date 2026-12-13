/*
<form id="fuelForm">
  <input type="number" id="fuelInput" />
  <button type="submit" id="submitFuel">Submit Fuel</button>
</form>
<p id="message"></p>
*/
const form = document.getElementById('fuelForm') as HTMLFormElement
const fuelInput = document.getElementById('fuelInput') as HTMLInputElement
const message = document.getElementById('message') as HTMLParagraphElement
// const button = document.getElementById('submitFuel') as HTMLButtonElement

form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault()
    const data = Number(fuelInput.value)
    if (Number.isNaN(data) || data < 0 || data > 100) {
        message.textContent = 'Invalid fuel input. Please enter a number between 0 and 100.'
    } else {
        message.textContent = `Fuel level set to: ${data}`
    }
})
