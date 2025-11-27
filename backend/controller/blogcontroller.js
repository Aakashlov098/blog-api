const Blog = require("../Modals/blogSchema");

const getdata = async (req, res) => {
  const blogs = await Blog.find();

  if (!blogs) {
    res.status(404);
    res.json({
      msg: "No Blogs Found!!",
    });
  }

  res.json(blogs);
};
const getDataByid = async (req, res) => {
  const blogs = await Blog.findById(req.params.id);
  console.log(req.body);
  if (!blogs) {
    res.status(404);
    res.json({
      msg: "NO Blogs Found!!",
    });
  }
  res.json(blogs);
};
const adddata = async (req, res) => {
  const { title, description, author } = req.body;
  console.log(req.body);

  if (!title || !description || !author) {
    res.status(400);
    res.json({
      msg: "Please Fill All Details...",
    });
  }

  // save Documnet in Db
  const newBlog = await Blog.create({
    title,
    description,
    author,
    user: req.user._id,
    name: req.user,
    blogImage : req.file.path
  });

  if (!newBlog) {
    res.status(400);
    res.json({
      msg: "Blog Not Created!",
    });
  }

  res.status(201).json(newBlog);
};

// METHOD : DELETE

const deletedata = async (req, res) => {
  const user = req.user;
  const blog = await Blog.findById(req.params.id);

  if (user._id.toString() === blog._id.toString()) {
    await Blog.findByIdAndDelete(req.params.id);
    res.status(200).json({
      _id: req.params.id,
      msg: "Blog Deleted!!",
    });
  }
  else{
    res.status(401).json({
        massage : "You Are Not Authorized To Delete This Blog"
    })
  }
};
const updatedata = async (req, res) => {

    const user = req.user;
  const blog = await Blog.findById(req.params.id);

  if (user._id.toString() === blog._id.toString()) { 
  const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updatedBlog) {
    res.status(400);
    throw new Error("Blog Not Updated!!");
  }
  res.status(200).json(updatedBlog);
}
else{
     res.status(401).json({
        massage : "You Are Not Authorized To Update This Blog"
    })
}
};

module.exports = { getdata, adddata, deletedata, updatedata, getDataByid };
