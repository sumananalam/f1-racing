const News = require('../models/News');

// @desc    Get all news articles (sorted by date descending)
// @route   GET /api/news
// @access  Public
const getNews = async (req, res, next) => {
  try {
    const news = await News.find({}).sort({ publishedAt: -1 });
    res.json({ success: true, count: news.length, data: news });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single news article by ID
// @route   GET /api/news/:id
// @access  Public
const getNewsById = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) {
      res.status(404);
      throw new Error('News article not found');
    }
    res.json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new news article
// @route   POST /api/news
// @access  Private/Admin
const createNews = async (req, res, next) => {
  try {
    const { title, content, summary, author, image, publishedAt } = req.body;

    const article = await News.create({
      title,
      content,
      summary,
      author,
      image,
      publishedAt: publishedAt || Date.now()
    });

    res.status(201).json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};

// @desc    Update news article
// @route   PUT /api/news/:id
// @access  Private/Admin
const updateNews = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) {
      res.status(404);
      throw new Error('News article not found');
    }

    const fieldsToUpdate = ['title', 'content', 'summary', 'author', 'image', 'publishedAt'];

    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        article[field] = req.body[field];
      }
    });

    const updatedArticle = await article.save();
    res.json({ success: true, data: updatedArticle });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete news article
// @route   DELETE /api/news/:id
// @access  Private/Admin
const deleteNews = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) {
      res.status(404);
      throw new Error('News article not found');
    }

    await article.deleteOne();
    res.json({ success: true, message: 'News article deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews
};
