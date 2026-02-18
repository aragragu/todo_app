const express = require('express')
const cors = require('cors')

const todosRoutes = require('./routes/todos')



const app = express()
const PORT = 5000



app.use(cors())
app.use(express.json())
app.use('/api', todosRoutes)


app.listen(PORT, () => {
	console.log(`Server running on http://${PORT}`)
})

