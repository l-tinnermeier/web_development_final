module.exports = {
  list: async function(req, res) {
    const courseProjects = await CourseProjects.find().sort("id ASC");
    return res.view("/", {courseProjects});
  },
  create: async function(req, res) {
    console.log(req.allParams());

    const params = req.allParams();

    const title = params.title;
    const description = params.description;
    const image = params.image;
    const id = params.id;

    try {
      await CourseProjects.create({
        title: title,
        description: description,
        image: image,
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
    const image = params.image;
    const id = params.id;

    try {
      const topic = await CourseProjects.updateOne({
        // Finds the row of the model to update
        id: id
      }).set({
          // Updating the parameters
          title: title,
          description: description,
          link: image,
      });

    } catch(err) {
      return res.badRequest(err.message);
    }

    return res.redirect("/");
  },

  delete: async function(req, res) {
    const params = req.allParams();
    const id = params.id;

    const deleted = await CourseProjects.destroyOne({id : id});

    if (!deleted) { return res.notFound(); }
    else { return res.redirect("/")}
  }
}
