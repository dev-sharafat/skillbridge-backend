import "dotenv/config";
export const configs = {
    port: process.env.PORT,
    db_url: process.env.DATABASE_URL,
    jwt: {
        access_token: process.env.ACCESS_TOKEN,
    },
    app_url: process.env.APP_URL,
};
//# sourceMappingURL=config.js.map