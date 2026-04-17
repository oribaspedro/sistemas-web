import guitarRouter from "@modules/guitars/routes/guitar.routes";
import { Router } from "express";

const routes = Router();
routes.use('/guitars', guitarRouter);

routes.get('/', (request, response) => {
    response.json({message: 'Hello Dev!'});
    return;
})

export default routes;