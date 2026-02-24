import { body, param } from 'express-validator';
import { checkValidators } from './checkValidators.js';
import { validateJWT } from './validate-JWT.js';
import { isPostOwner } from './validate-author.js';

export const validateCreatePost = [
    validateJWT,
    body('title')
        .notEmpty().withMessage('El título es obligatorio.')
        .isLength({ max: 100 }).withMessage('El título no puede exceder 100 caracteres.'),
    body('category')
        .notEmpty().withMessage('La categoría es obligatoria.'),
    body('text')
        .notEmpty().withMessage('El texto principal es obligatorio.')
        .isLength({ max: 1000 }).withMessage('El texto no puede exceder 1000 caracteres.'),
    checkValidators,
];

export const validateGetPostsByUser = [
    param('idUser')
        .notEmpty().withMessage('El ID del usuario es requerido'),
    checkValidators
];

export const validateUpdatePost = [
    validateJWT,
    param('id')
        .isMongoId().withMessage('El ID de la publicación debe ser un MongoId válido.'),
    isPostOwner,
    body('title')
        .optional()
        .trim()
        .notEmpty().withMessage('El título no puede quedar vacío.'),
    body('category')
        .optional()
        .trim()
        .notEmpty().withMessage('La categoría no puede quedar vacía.'),
    body('text')
        .optional()
        .trim()
        .notEmpty().withMessage('El texto no puede quedar vacío'),
    checkValidators,
];

export const validateDeletePost = [
    validateJWT,
    param('id')
        .isMongoId().withMessage('El ID de la publicación no es válido.'),
    isPostOwner,
    checkValidators,
];