const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true
        },

        excerpt: {
            type: String,
            required: function () {
                return this.status === 'published'
            }
        },

        content: {
            type: String,
            required: function () {
                return this.status === 'published'
            }
        },

        coverUrl: {
            type: String,
            default: ''
        },

        author: {
            type: String,
            default: 'NEXORA Team'
        },

        tags: {
            type: [String],
            default: []
        },

        status: {
            type: String,
            enum: ['draft', 'published'],
            default: 'published'
        },

        readTime: {
            type: String,
            default: '3 min read'
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model('Blog', blogSchema)