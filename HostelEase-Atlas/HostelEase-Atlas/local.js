import 'dotenv/config'
import app from './backend.js'
app.listen(5050,'127.0.0.1',()=> console.log('http://127.0.0.1:5050'))
