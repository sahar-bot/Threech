import axios from "axios";


const apiOptions = {
    server: "http://localhost:3000"
};
if (process.env.NODE_ENV === "production") {
    apiOptions.server = "";
}


const _renderIndex = function(req, res, posts, error) {
    res.render("index", {posts, error});
};


class PostController {
    async getAll(req, res) {
        const url = apiOptions.server + "/api/posts";
        let posts = [];

        try {
            const response = await axios.get(url);

            if (response.status === 200 && Array.isArray(response.data)) {
                posts = response.data;
            } else {
                console.log("API error or non-array body:", response.data);
            }
        } catch(e) {
            console.log("Request failed:", e.message);
        }

        _renderIndex(req, res, posts);
    }

    async createPost(req, res) {
        const url = apiOptions.server + "/api/posts";

        const postData = {
            title: req.body.title,
            content: req.body.content
        };

        try {
            const response = await axios.post(url, postData);

            if (response.status === 201) {
                res.redirect("/");
            } else {
               res.status(response.status)
               _renderIndex(req, res, [], "Error appeared during post creation"); 
            }

        } catch(e) {
            const status = e.response ? e.response.status : 500;
            const message = e.response ? e.response.data.message : e.message;

            res.status(status);
            _renderIndex(req, res, [], message)
        }
    }
}


export default new PostController();