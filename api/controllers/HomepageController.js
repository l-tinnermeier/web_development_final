module.exports = {
  render: async function(req, res) {
    const courseTopics = await CourseTopics.find().sort("id ASC");
    const courseProjects = await CourseProjects.find().sort("id ASC");

    return res.view("pages/homepage", {courseTopics, courseProjects});
  }
}
