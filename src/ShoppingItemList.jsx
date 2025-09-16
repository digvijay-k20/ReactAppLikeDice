// import PropTypes from 'prop-type'

export default function ShoppingItemList({ item, quantity, completed }) {
  const styles = {
    color: completed ? 'green' : 'red',
    textDecoration: completed ? 'line-through' : 'none',
  }
  return (
    <li style={styles}>
      {item}-{quantity}
    </li>
  )
}

//use of proptype is to mention datatype
// ShoppingItemList.propTypes = {
//   item: PropTypes.string,
// }

// <li
//           key={i.id}
//           style={{
//             color: i.completed ? 'green' : 'red',
//             textDecoration: i.completed ? 'line-through' : 'none',
//           }}
//         >
//           {i.item}-{i.quantity}
//         </li>
