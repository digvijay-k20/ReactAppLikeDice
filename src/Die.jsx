export default function Die({ numside = 6 }) {
  const roll = Math.floor(Math.random() * numside) + 1
  return (
    <p>
      Rolling--{numside}-DieRoll--{roll}
    </p>
  )
}
