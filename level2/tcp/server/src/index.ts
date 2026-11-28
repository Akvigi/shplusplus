import {createServer} from 'net';

const port = 3000;

const server = createServer()

server.on('connection', (socket) => {
    let value: string = ''

    socket.on('data', (data) => {
        const parsedData = Buffer.from(data).toString()
        value+=parsedData
        if(value.includes('-/-/end')) {
            value = value.replace('-/-/end', '')
            console.log("message:", value)
            console.log("date:", new Date().toUTCString())
            console.log("ip:", socket.remoteAddress + ":" + socket.remotePort)
            socket.write(Buffer.from(value))
            socket.write(Buffer.from('-/-/end'))
            value = ''
        }
    })
    socket.on('close', () => {
        console.log('connection with client closed')
    })
})

server.listen(port, () => {
    console.log('TCP server started on port 3000')
})