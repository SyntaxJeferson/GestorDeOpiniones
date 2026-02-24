import { Router } from 'express';

import {
    createComment,
    getMyComments,
    getPostComments,
    updateComment,
    deleteComment
} from './comment.controller.js';

import {
    validateCreateComment,
    validateGetPostComments,
    validateUpdateComment,
    validateDeleteComment
} from '../../middlewares/comment-validators.js';

import { requestLimit } from '../../middlewares/request-limit.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { isCommentOwner } from '../../middlewares/validate-author.js';

const router = Router();

router.use(requestLimit);

router.get(
    '/my-comments',
    validateJWT,
    getMyComments
);

router.get(
    '/:idPost',
    validateGetPostComments,
    getPostComments
);

router.post(
    '/',
    validateJWT,
    validateCreateComment,
    createComment
);

router.put(
    '/:id',
    validateJWT,
    isCommentOwner,
    validateUpdateComment,
    updateComment
);

router.delete(
    '/:id',
    validateJWT,
    isCommentOwner,
    validateDeleteComment,
    deleteComment
);

export default router;