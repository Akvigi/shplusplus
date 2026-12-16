import express from 'express'
import cors from 'cors'

enum Action {
    INCREMENT = 'increment',
    DECREMENT = 'decrement',
}

const state: {
    positive: Action.INCREMENT[],
    negative: Action.DECREMENT[]
} = {
    positive: [],
    negative: [],
}

const main = async () => {
    const app = express(),
        router = express.Router()


    router
        .use(express.json())
        .use(cors({origin: 'http://localhost:5173'}))
        .get('/api/count', (_req, res) => {
            res.send(JSON.stringify(state))
        })
        .post('/api/count', (req, res) => {
            const action = req.body.action
            if (!action) {
                return res.status(400).send({error: 'Missing action'})
            }

            switch (action) {
                case Action.INCREMENT:
                    state.positive.push(Action.INCREMENT)
                    break
                case Action.DECREMENT:
                    state.negative.push(Action.DECREMENT)
                    break
                default:
                    return res.status(400).send({error: 'Invalid action'})
            }

            res.send(JSON.stringify(state))
        })

    app.use('/', router)

    const server = app.listen(3005, () => {
        console.log('Server started on port 3005')
    })
}

main()