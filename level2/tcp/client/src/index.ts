import readline from 'node:readline'
import {Socket} from 'net';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const port = 3000;
const hostname = '127.0.0.1';

const client = new Socket()

let start: {
    text: string | undefined
    date: number
} = {date: Date.now(), text: undefined}

const askServer = () => {
    rl.question('Hi, exit for close: ', (value) => {
        console.log("Sending: " + value + '...')
        start = {
            date: Date.now(),
            text: value
        }

        client.write(Buffer.from(value))
        client.write(Buffer.from('-/-/end'))
    })
}

client.connect({port, host: hostname}, () => {
    console.log('connected to server')
    askServer()
    let value: string = ""

    client.on('data', (data) => {
        const parsedComeback = Buffer.from(data).toString()
        value+=parsedComeback

        if(value.includes('-/-/end')) {
            value = value.replace('-/-/end', '')
            console.log('Successful comeback:', value, (Date.now() - start.date) + 'ms')
            if (value === start.text) {
                console.log('Text identical')
            } else {
                console.log("Text differs")
            }

            if (value !== 'exit') {
                askServer()
                value = ''
            } else {
                rl.close()
                client.end()
            }
        }
    })
})





