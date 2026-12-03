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
}


export default new PostController();