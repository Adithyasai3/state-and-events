import './index.css'

const Counter = () => {
  const onIncrement = () => {
    console.log('Hello World!!')
  }
  return (
    <div className="container">
      <h1 className="heading">Counter</h1>
      <p className="count">0</p>

      <div>
        <button onClick={onIncrement} type="button" className="button">
          Increase
        </button>
        <button type="button" className="button">
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Counter
