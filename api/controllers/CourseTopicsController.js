module.exports = {
  list: async function(req, res) {
    const courseTopics = await CourseTopics.find().sort("id ASC");
    return res.view("pages/homepage", {courseTopics});
  },
  create: async function(req, res) {
    console.log(req.allParams());

    const params = req.allParams();

    const title = params.title;
    const description = params.description;
    const link = params.link;
    const id = params.id;

    try {
      await CourseTopics.create({
        title: title,
        description: description,
        link: link,
        id: id
      });
    } catch (err) {
      return res.badRequest(err.message);
    }
    return res.redirect("/");
  },

  update: async function(req, res) {
    const params = req.allParams();

    const title = params.title;
    const description = params.description;
    const link = params.link;
    const id = params.id;

    try {
      const topic = await CourseTopics.updateOne({
        // Finds the row of the model to update
        id: id
      }).set({
          // Updating the parameters
          title: title,
          description: description,
          link: link,
      });

    } catch(err) {
      return res.badRequest(err.message);
    }

    return res.redirect("/");
  },

  delete: async function(req, res) {
    const params = req.allParams();
    const id = params.id;

    const deleted = await CourseTopics.destroyOne({id : id});

    if (!deleted) { return res.notFound(); }
    else { return res.redirect("/")}
  }
}
