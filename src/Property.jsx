import PropertyList from './PropertyList'
import './PropertyList.css'

export default function Property({ property }) {
  return (
    <div className="PropertyList">
      {property.map((p) => (
        <PropertyList
          key={p.id}
          name={p.name}
          rating={p.rating}
          price={p.price}
        />
      ))}
    </div>
  )
}
