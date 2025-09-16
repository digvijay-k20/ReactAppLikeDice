import ShoppingItemList from './ShoppingItemList'

export default function ShoppingLists({ items }) {
  return (
    <ul>
      {items.map((i) => (
        <ShoppingItemList
          key={i.id}
          item={i.item}
          quantity={i.quantity}
          completed={i.completed}
        />
      ))}
    </ul>
  )
}
