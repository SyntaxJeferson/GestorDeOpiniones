import { Schema, model } from 'mongoose';

const CommentSchema = Schema(
    {
        text: {
            type: String,
            required: [true, 'El comentario no puede ir vacío']
        },
        postId: {
            type: Schema.Types.ObjectId,
            ref: 'Post',
            required: true
        },
        authorId: {
            type: String,
            required: [true, 'El ID del autor es obligatorio'] // Viene del token de .NET
        },
        status: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default model('Comment', CommentSchema);