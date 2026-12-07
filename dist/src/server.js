import app from "./app";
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
    }
    catch (error) {
        console.log("The error is ", error);
    }
}
main();
//# sourceMappingURL=server.js.map