 import mongoose from 'mongoose'
 import { DB_NAME } from '../constant.js'

 const connectDB = async () => {
    try {
        const connectInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        // console.log(connectInstance )
        console.log(connectInstance.connection.host, "DATABASE CONNECTED")
    } catch (error) {
        console.log("Mongoose connection error",error)
        process.exit(1)
    }
 }

 export default connectDB;