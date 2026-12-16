import {useEffect, useState} from 'react'
import './App.css'

enum Action {
    INCREMENT = 'increment',
    DECREMENT = 'decrement',
}

type BackendResponse = {
    positive: Action.INCREMENT[],
    negative: Action.DECREMENT[]
}

function App() {
    const [negCount, setNegativeCount] = useState<BackendResponse['negative']>([]),
        [posCount, setPositiveCount] = useState<BackendResponse['positive']>([]),
        [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading')

    useEffect(() => {
        const getCount = () => {
            return fetch('http://localhost:3005/api/count', {
                method: 'GET',
            })
                .then((res) => res.json())
                .then((data: { positive: any, negative: any }) => {
                    setNegativeCount(data.negative)
                    setPositiveCount(data.positive)
                    setStatus('success')
                }).catch(() => setStatus('error'))
        }
        getCount()
    }, [])

    const handleClick = async (action: Action) => {
        setStatus('loading')

        try {
            let result: Response | void | undefined = undefined
            switch (action) {
                case Action.DECREMENT:
                    result = await fetch('http://localhost:3005/api/count', {
                        method: 'POST',
                        body: JSON.stringify({
                            action: Action.DECREMENT,
                        }),
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    break
                case Action.INCREMENT:
                    result = await fetch('http://localhost:3005/api/count', {
                        method: 'POST',
                        body: JSON.stringify({
                            action: Action.INCREMENT,
                        }),
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    break
            }

            await result?.json().then((data: BackendResponse | { error: string }) => {
                if ('error' in data) {
                    setStatus('error')
                    return
                }
                setNegativeCount(data.negative)
                setPositiveCount(data.positive)
                setStatus('success')
            })
        } catch {
            setStatus('error')
        }
    }

    if (status === 'loading') {
        return "loading..."
    }
    if (status === 'error') {
        return "Error occurred while fetching data"
    }

    return (
        <div>
            <div>
                <p>
                    positive count: {posCount.length}
                </p>
                <button onClick={() => handleClick(Action.INCREMENT)}>
                    +
                </button>
            </div>
            <div>
                <p>
                    negative count: {negCount.length}
                </p>
                <button onClick={() => handleClick(Action.DECREMENT)}>
                    -
                </button>
            </div>
        </div>
    )
}

export default App
