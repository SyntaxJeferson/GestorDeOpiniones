import { Schema, model } from 'mongoose';

const PostSchema = Schema(
    {
        title: { 
            type: String, 
            required: [true, 'El título es obligatorio'] 
        },
        category: { 
            type: String, 
            required: [true, 'La categoría es obligatoria'] 
        },
        text: { 
            type: String, 
            required: [true, 'El texto principal es obligatorio'] 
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

export default model('Post', PostSchema);