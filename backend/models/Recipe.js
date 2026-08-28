import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        text: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);


const recipeSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: String,

    category: String,

    cookingTime: String,

    ingredients: [String],

    instructions: [String],

    image: String,

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],

    // COMMENTS
    comments: [
        commentSchema
    ]

}, {
    timestamps: true
});


export default mongoose.model("Recipe", recipeSchema);