// function handleClick() {
//   console.log('Hey!!I am Digvijay')
// }

// export default function Clicker() {
//   return (
//     <div>
//       <h1>Hey!!</h1>
//       <button onClick={handleClick}>click</button>
//     </div>
//   )
// }

function AlertMessage(m) {
  alert(m)
}

export default function Clicker({ message, buttonText }) {
  return (
    <div>
      <button onClick={() => AlertMessage(message)}>{buttonText}</button>
    </div>
  )
}
