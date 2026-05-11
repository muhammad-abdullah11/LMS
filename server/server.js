const { server } = require("./src/app")
const connectDB = require("./src/db/connectDb")
require("dotenv").config()


server.listen(process.env.PORT, () => {
    console.log(`server is running at port ${process.env.PORT}`)
    connectDB()
})