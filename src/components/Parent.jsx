import Child from "./Child";
const Parent = ({ name }) => {
  return (
  <div>
   <h1>Hello my name is Parent {name}</h1>
   <Child name={name} />
  </div>
  )
  }
  export default Parent;