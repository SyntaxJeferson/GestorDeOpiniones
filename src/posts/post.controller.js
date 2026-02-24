import Post from './post.model.js';

export const createPost = async (req, res) => {
    try {
        const { title, category, text } = req.body;
        const post = new Post({ title, category, text, authorId: req.user.id });
        await post.save();
        res.status(201).json({ msg: 'Publicación creada con éxito', post });
    } catch (error) {
        res.status(500).json({ msg: 'Error al crear la publicación', error: error.message });
    }
};

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find({ status: true });
        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener publicaciones', error: error.message });
    }
};

export const getMyPosts = async (req, res) => {
    try {
        const posts = await Post.find({ authorId: req.user.id, status: true });
        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener tus publicaciones', error: error.message });
    }
};

export const getPostsByUser = async (req, res) => {
    try {
        const { idUser } = req.params;
        const posts = await Post.find({ authorId: idUser, status: true });
        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener las publicaciones del usuario', error: error.message });
    }
};

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        // Evitamos que intenten cambiar el authorId o _id inyectándolo en el body
        const { _id, authorId, status, ...data } = req.body;
        const post = await Post.findByIdAndUpdate(id, data, { new: true });
        res.status(200).json({ msg: 'Publicación actualizada', post });
    } catch (error) {
        res.status(500).json({ msg: 'Error al actualizar publicación', error: error.message });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByIdAndUpdate(id, { status: false }, { new: true });
        res.status(200).json({ msg: 'Publicación eliminada', post });
    } catch (error) {
        res.status(500).json({ msg: 'Error al eliminar publicación', error: error.message });
    }
};