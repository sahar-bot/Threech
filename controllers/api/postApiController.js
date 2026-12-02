import Post from "../../models/Post.js";


class PostApiController {
    async getAll(req, res) {
        try {
            const posts = await Post.find();
            res.status(200).json(posts);
        } catch(e) {
            console.log(e);
            res.status(500).json({message: "Something went wrong."});
        }
    }

    async create(req, res) {
        try {
            const {title, content} = req.body;

            if (!title || !content) {
                return res.status(400).json({message: "Title and content are required."});
            }

            // PASSPORT JS IS COMING
            const author = "anon";

            const post = await Post.create({author, title, content});
            res.status(201).json(post);
        } catch(e) {
            console.log(e);
            res.status(500).json({message: "Something went wrong."});
        }
    }

    async remove(req, res) {
        try {
            const {id} = req.params;
            const post = await Post.findById(id);

            if (!post) {
                return res.status(404).json({message: "Post not found."});
            }

            // PASSPORT JS IS COMING
            // if (post.author !== req.user.username) {
            //     return res.status(403).json({message: "Forbidden access."});
            // }

            await Post.findByIdAndDelete(id);
            res.status(200).json({message: "Post deleted."});
        } catch(e) {
            console.log(e);
            res.status(500).json({message: "Something went wrong."});
        }
    }
}


export default new PostApiController();