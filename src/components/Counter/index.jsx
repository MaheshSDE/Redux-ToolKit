import './index.css'
import {useSelector, useDispatch} from 'react-redux'
import {increment, decrement} from '../../reducers/counterSlice'

const Counter = () => {
  const counting = useSelector(state => state.counter.count)
  const dispatch = useDispatch()

  const increase = () => {
    dispatch(increment({value: 1}))
  }

  const decrease = () => {
    dispatch(decrement({value: 1}))
  }

  return (
    <div className="container">
      <h1 className="heading">Counter</h1>
      <p className="count">{counting}</p>
      <div className="buttons-container">
        <button type="button" className="button" onClick={increase}>
          Increase
        </button>
        <button type="button" className="button" onClick={decrease}>
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Counter
