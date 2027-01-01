
const express = require('express')
const router = express.Router()

const Blog = require('../models/Blog')

// GET - Fetch all published blog articles
router.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find({ status: 'published' })
            .sort({ createdAt: -1 })

        res.status(200).json(blogs)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch blog articles',
            error: error.message
        })
    }
})

// POST - Create a new blog article
router.post('/', async (req, res) => {
    try {
        const {
            title,
            category,
            excerpt,
            content,
            coverUrl,
            author,
            tags,
            status,
            readTime
        } = req.body

        const newBlog = new Blog({
            title,
            category,
            excerpt,
            content,
            coverUrl,
            author,
            tags,
            status,
            readTime
        })

        const savedBlog = await newBlog.save()

        res.status(201).json({
            message: 'Blog article created successfully',
            blog: savedBlog
        })
    } catch (error) {
        res.status(400).json({
            message: 'Failed to create blog article',
            error: error.message
        })
    }
})

// DELETE - Delete a blog article
router.delete('/:id', async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id)

        if (!deletedBlog) {
            return res.status(404).json({
                message: 'Blog article not found'
            })
        }

        res.status(200).json({
            message: 'Blog article deleted successfully'
        })
    } catch (error) {
        res.status(400).json({
            message: 'Failed to delete blog article',
            error: error.message
        })
    }
})

module.exports = router
