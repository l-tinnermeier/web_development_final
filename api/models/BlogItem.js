module.exports = {
  attributes: {
    title: {type: "string", required: true},
    tags: {type: "string", required: false},
    readingTime: {type: "number", required: false},
    content: {type: "string", required: true},
  }
}
