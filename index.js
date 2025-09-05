const dotenv = require("dotenv")
dotenv.config()

const config = require("./src/config/evn");
const prisma = require("./prisma/client");
const app = require("./src/app");

const main = async() => {
    try{
        await prisma.$connect();
        app.listen(config.port, ()=>{
            console.log(`server is listening on port ${config.port}`)
        })
    }
    catch(err){
        console.error(err);
        process.exit(1);
    }
}

//Connect to db and listen on port
main()