import { useState } from 'react'   
function Counter() {
  const [counter, setCounter] = useState(0);
  const addvalue = () => {
    setCounter(counter + 1);
  }
  const removalue = () => {
    setCounter(counter - 1);
  }
  return (
    <>
      <h1>hello world</h1>
      <h4>counter value : {counter}</h4>
      <button onClick={addvalue}>add value {counter}</button>
      <br />
      <button onClick={removalue}>remove value {counter}</button>
    </>
  )
}
export default Counter