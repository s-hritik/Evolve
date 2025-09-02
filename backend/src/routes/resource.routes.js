import { Router } from 'express';
import { getAllResources, createResource } from '../controllers/resource.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const resourceRouter = Router();

resourceRouter.route("/").get(getAllResources);

resourceRouter.route("/").post(auth, createResource);

export default resourceRouter;