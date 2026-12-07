import { NextFunction, Request, Response } from 'express';
declare const RequestValidator: (schema: any) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default RequestValidator;
//# sourceMappingURL=request_Validetor.d.ts.map