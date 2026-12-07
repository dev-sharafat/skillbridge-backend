const RequestValidator = (schema) => {
    return async (req, res, next) => {
        try {
            await schema.parseAsync(req.body);
            next();
        }
        catch (err) {
            next(err);
        }
    };
};
export default RequestValidator;
//# sourceMappingURL=request_Validetor.js.map