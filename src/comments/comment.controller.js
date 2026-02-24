import Comment from './comment.model.js';
import Post from '../posts/post.model.js';

export const createComment = async (req, res) => {
    try {
        const { text, postId } = req.body;
        const postExists = await Post.findOne({ _id: postId, status: true });
        
        if (!postExists) return res.status(404).json({ msg: 'La publicación no existe o fue eliminada' });

        const comment = new Comment({ text, postId, authorId: req.user.id });
        await comment.save();
        res.status(201).json({ msg: 'Comentario agregado', comment });
    } catch (error) {
        res.status(500).json({ msg: 'Error al crear el comentario', error: error.message });
    }
};

export const getMyComments = async (req, res) => {
    try {
        const comments = await Comment.find({ authorId: req.user.id, status: true });
        res.status(200).json({ comments });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener tus comentarios', error: error.message });
    }
};

export const getPostComments = async (req, res) => {
    try {
        const { idPost } = req.params;
        const comments = await Comment.find({ postId: idPost, status: true });
        res.status(200).json({ comments });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener los comentarios de la publicación', error: error.message });
    }
};

export const updateComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;
        const comment = await Comment.findByIdAndUpdate(id, { text }, { new: true });
        res.status(200).json({ msg: 'Comentario actualizado', comment });
    } catch (error) {
        res.status(500).json({ msg: 'Error al actualizar el comentario', error: error.message });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comment.findByIdAndUpdate(id, { status: false }, { new: true });
        res.status(200).json({ msg: 'Comentario eliminado', comment });
    } catch (error) {
        res.status(500).json({ msg: 'Error al eliminar el comentario', error: error.message });
    }
};