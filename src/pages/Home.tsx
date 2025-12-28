import { useAppDispatch, useAppSelector } from '@/store'
import { decrement, increment, selectCount } from '@/features/counter/counterSlice'
import { App } from '@/App'

export default function Home() {
  const dispatch = useAppDispatch()
  const count = useAppSelector(selectCount)

  return (
    <>
      <App />
      <div className="card">
        <div className="row">
          <button aria-label="Increment value" onClick={() => dispatch(increment())}>
            Increment
          </button>
          <span>Count: {count}</span>
          <button aria-label="Decrement value" onClick={() => dispatch(decrement())}>
            Decrement
          </button>
        </div>
      </div>
    </>
  )
}
