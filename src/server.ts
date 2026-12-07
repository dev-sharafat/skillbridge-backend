import app from "./app";
<<<<<<< HEAD
import { configs } from "./config/config";
import { prisma } from "./lib/prisma";

const PORT = configs.port || 3000;
async function main() {
  try {
    await prisma.$connect();
    console.log("Connected to the database successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("The error is ", error);
  }
}
main();
=======
import { prisma } from "./lib/prisma";


const PORT = process.env.PORT || 3000
async function main(){
    try{
        await prisma.$connect();
        console.log("Connected to the database successfully")
        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`)
        })
    }catch(error){
        console.log("The error is ",error)

    }
}
main()
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
