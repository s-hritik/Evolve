import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Resource } from '../models/resource.model.js';

const getAllResources = AsyncHandler(async (req, res) => {
    const resources = await Resource.find({});
    return res.status(200).json(new ApiResponse(200, resources, "Resources fetched successfully"));
});

const createResource = AsyncHandler(async (req, res) => {
    if (req.user.role !== 'instructor') {
        throw new ApiError(403, "You are not authorized to add resources.");
    }

    const { title, description, type, fileUrl } = req.body;
    if (!title || !type || !fileUrl) {
        throw new ApiError(400, "Title, type, and file URL are required.");
    }

    const resource = await Resource.create({ title, description, type, fileUrl });
    return res.status(201).json(new ApiResponse(201, resource, "Resource created successfully"));
});

export { getAllResources, createResource };