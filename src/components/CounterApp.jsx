//import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import CounterSlice from './CounterSlice'

const actions = CounterSlice.actions

const CounterApp = () => {
    const dispatch = useDispatch()

    const count = useSelector((store) => store.counterState.count)

    const onDecrement = () => {
        if (count <= 0) {
            alert("cant be less than zero")
            return
        }

        dispatch(actions.decrement())
    }

    return (
        <div className='container'>
            <h1>Counter APP</h1>
            <div className='btn-container'>
                <button className='btn' onClick={onDecrement}>-</button>
                <h2>{count}</h2>
                <button className='btn' onClick={() => dispatch(actions.increment())}>+</button>
            </div>
        </div>
    )
}

export default CounterApp