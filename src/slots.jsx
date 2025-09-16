export default function Slots({ val1, val2, val3 }) {
  const isWinner = val1 === val2 && val1 === val3

  return (
    <div>
      <h1>
        {val1} {val2} {val3}
      </h1>
      <h3 style={{ color: isWinner ? 'green' : 'red' }}>
        {isWinner ? 'You Win' : 'You Lose'}
      </h3>
      {isWinner && <h4>congrats</h4>}
    </div>
  )
}
