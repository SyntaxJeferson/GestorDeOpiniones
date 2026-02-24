import { body, param } from 'express-validator';
import { checkValidators } from './checkValidators.js';
import { validateJWT } from './validate-JWT.js';
import { isCommentOwner } from './validate-author.js';

export const validateCreateComment = [
    validateJWT,
    body('postId')
        .isMongoId().withMessage('El ID de la publicación a comentar debe ser un MongoId válido.'),
    body('text')
        .notEmpty().withMessage('No puedes publicar un comentario en blanco.')
        .isLength({ max: 500 }).withMessage('El comentario no puede exceder 500 caracteres.'),
    checkValidators,
];

export const validateGetPostComments = [
    param('idPost')
        .isMongoId().withMessage('El ID de la publicación debe ser un MongoId válido'),
    checkValidators,
];

export const validateUpdateComment = [
    validateJWT,
    param('id')
        .isMongoId().withMessage('El ID del comentario no es válido.'),
    isCommentOwner,
    body('text')
        .trim()
        .notEmpty().withMessage('El texto del comentario no puede quedar vacío.'),
    checkValidators,
];

export const validateDeleteComment = [
    validateJWT,
    param('id')
        .isMongoId().withMessage('El ID del comentario no es válido'),
    isCommentOwner,
    checkValidators,
];