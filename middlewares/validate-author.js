import Post from '../src/posts/post.model.js';
import Comment from '../src/comments/comment.model.js';

export const isPostOwner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);
        
        if (!post) return res.status(404).json({ msg: 'Publicación no encontrada' });
        
        // Comparamos el authorId de la base de datos con el ID del token
        if (post.authorId !== req.user.id) {
            return res.status(403).json({ msg: 'No tienes permiso para modificar o eliminar esta publicación' });
        }
        next();
    } catch (error) {
        res.status(500).json({ msg: 'Error al validar el propietario de la publicación' });
    }
};

export const isCommentOwner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const comment = await Comment.findById(id);
        
        if (!comment) return res.status(404).json({ msg: 'Comentario no encontrado' });
        
        // Comparamos el authorId de la base de datos con el ID del token
        if (comment.authorId !== req.user.id) {
            return res.status(403).json({ msg: 'No tienes permiso para modificar o eliminar este comentario' });
        }
        next();
    } catch (error) {
        res.status(500).json({ msg: 'Error al validar el propietario del comentario' });
    }
};