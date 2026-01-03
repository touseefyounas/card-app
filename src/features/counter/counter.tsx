import type { RootState } from '../../store/store'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './counterSlice'
import Button from '../../components/common/atoms/Button';

export default function Counter() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <div>
        <Button
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
          width="medium"
          hoverColor="primary"
          roundedBorder="none"
          bgColor="primary"
        >
          Increment
        </Button>
        <span>{count}</span>
        <Button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
          width="medium"
          hoverColor="primary"
          roundedBorder="none"
          bgColor="primary"
        >
          Decrement
        </Button>
      </div>
    </div>
  )
}