module.exports = {
  list: async function(req, res) {
    const blogItems = await BlogItem.find().sort("id ASC");
    return res.view("pages/blog", {blogItems});
  },

  create: async function(req, res) {
    console.log(req.allParams());

    const params = req.allParams();

    const title = params.title;
    const tags = params.tags;
    const readingTime = params.readingTime;
    const content = params.content;

    try {
      await BlogItem.create({
        title: title,
        tags: tags,
        readingTime: readingTime,
        content: content,
      });
    } catch (err) {
      return res.badRequest(err.message);
    }
    return res.redirect("/blog");
  },

  view: async function(req, res) {
    // GET function
    const params = req.allParams();

    if (params.id == undefined) { return res.notFound(); }

    // Parsing URL
    let id = null;
    let blogItem = null

    if (params.id != null) {
      id = params.id;
      blogItem = await BlogItem.findOne({id : id});
      if (blogItem == undefined) { return res.notFound(); }
    }

    return res.view("pages/blog-post", {blogItem: blogItem})
  },

  update: async function(req, res) {
    const params = req.allParams();

    const title = params.title;
    const tags = params.tags;
    const readingTime = params.readingTime;
    const content = params.content;
    const id = params.id;


    try {
      const blogItem = await BlogItem.updateOne({
        // Finds the row of the model to update
        id: id
      }).set({
          // Updating the parameters
        title: title,
        tags: tags,
        readingTime: readingTime,
        content: content
      });

    } catch(err) {
      return res.badRequest(err.message);
    }

    return res.redirect("/blog-post?id=" + id);
  },

  delete: async function(req, res) {
    const params = req.allParams();
    const id = params.id;

    const deleted = await BlogItem.destroyOne({id: id});

    if (!deleted) { return res.notFound(); }
    else { return res.redirect("/blog")}
  },

  manage: async function(req, res) {
    const blogItems = await BlogItem.find().sort("id ASC");
    return res.view("pages/secure/edit-posts", {blogItems});
  },

  edit: async function(req, res) {
    const params = req.allParams();
    let id = null;
    let blogItem = null

    if (params.id != null) {
      id = params.id;
      blogItem = await BlogItem.findOne({id : id});
      if (blogItem == undefined) { return res.notFound(); }
    }

    return res.view("pages/secure/new-post", {blogItem: blogItem});
  }

}
