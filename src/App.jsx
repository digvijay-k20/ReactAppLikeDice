import Greeter from './Greeter'
import './App.css'
import Die from './Die'
import Slots from './slots'
import ShoppingLists from './ShoppingLists'
import Property from './Property'
import Clicker from './Clicker'
import Form from './Form'
import State from './State'
import Toggler from './Toggler'

// const data = [
//   {
//     id: 1,
//     item: 'Paneer',
//     quantity: 12,
//     completed: false,
//   },
//   {
//     id: 2,
//     item: 'Egg',
//     quantity: 1,
//     completed: true,
//   },
//   {
//     id: 3,
//     item: 'Carrot',
//     quantity: 12,
//     completed: true,
//   },
// ]

// const properties = [
//   {
//     id: 1,
//     name: 'Kulkarni Villa',
//     rating: 4.9,
//     price: 200,
//   },
//   {
//     id: 2,
//     name: 'Dk20 Mariot',
//     rating: 5,
//     price: 300,
//   },
//   {
//     id: 3,
//     name: 'Dk20 BlueZone',
//     rating: 5,
//     price: 400,
//   },
// ]

function App() {
  return (
    <>
      {/* <Greeter person="Digvijay" from="Kulkarni" /> */}
      {/* <Die numside={20} /> */}
      {/* it take default value */}
      {/* <Die /> */}
      {/* how to pass array */}
      {/* <listPicker values={[1,2,3]}/> */}
      {/* <listPicker objects={{a:1}}/>  {}---indicate jsx syntax*/}

      {/* <Slots val1={1} val2={3} val3={1} /> */}
      {/* <Property property={properties} /> */}
      {/* <Clicker /> */}
      {/* <Form /> */}
      {/* <Clicker message="Hi!!" buttonText="Please Text Me" />
      <Clicker message="Hey!!" buttonText="donot click" /> */}
      <Toggler />
    </>
  )
}

export default App
