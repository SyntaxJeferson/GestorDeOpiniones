import { Router } from 'express';

import { 
    createPost, 
    getPosts, 
    getMyPosts,
    getPostsByUser,
    updatePost, 
    deletePost 
} from './post.controller.js';

import { 
    validateCreatePost, 
    validateGetPostsByUser,
    validateUpdatePost, 
    validateDeletePost 
} from '../../middlewares/post-validators.js';

import { requestLimit } from '../../middlewares/request-limit.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { isPostOwner } from '../../middlewares/validate-author.js';

const router = Router();

router.use(requestLimit);

router.get(
    '/', 
    getPosts
);

router.get(
    '/my-posts',
    validateJWT,
    getMyPosts
);

router.get(
    '/:idUser',
    validateGetPostsByUser,
    getPostsByUser
);

router.post(
    '/', 
    validateJWT, 
    validateCreatePost,
    createPost
);

router.put(
    '/:id', 
    validateJWT, 
    isPostOwner, 
    validateUpdatePost,
    updatePost
);

router.delete(
    '/:id', 
    validateJWT,
    isPostOwner, 
    validateDeletePost,
    deletePost
);

export default router;