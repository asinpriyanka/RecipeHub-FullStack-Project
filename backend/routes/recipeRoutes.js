import express from "express";
import multer from "multer";
import Recipe from "../models/Recipe.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// ==============================
// MULTER IMAGE UPLOAD SETUP
// ==============================

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() + "-" + file.originalname;

        cb(null, uniqueName);
    }

});


const upload = multer({
    storage: storage
});


// ==============================
// GET ALL RECIPES
// ==============================

router.get("/", async (req, res) => {

    try {

        const recipes = await Recipe.find()
            .populate("author", "name")
            .populate("comments.user", "name")
            .sort({ createdAt: -1 });

        res.json(recipes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// ==============================
// ADD RECIPE WITH IMAGE
// ==============================

router.post(
    "/",
    protect,
    upload.single("image"),

    async (req, res) => {

        try {

            const {
                title,
                description,
                category,
                cookingTime,
                ingredients,
                instructions
            } = req.body;


            const recipe = await Recipe.create({

                title,

                description,

                category,

                cookingTime,

                ingredients: JSON.parse(ingredients),

                instructions: JSON.parse(instructions),

                image: req.file
                    ? `/uploads/${req.file.filename}`
                    : "",

                author: req.user.id

            });


            res.status(201).json(recipe);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// ==============================
// UPDATE RECIPE
// ==============================

router.put("/:id", protect, async (req, res) => {

    const recipe = await Recipe.findOne({
        _id: req.params.id,
        author: req.user.id
    });

    if (!recipe) {

        return res.status(404).json({
            message: "Recipe not found"
        });

    }

    Object.assign(recipe, req.body);

    await recipe.save();

    res.json(recipe);

});


// ==============================
// DELETE RECIPE
// ==============================

router.delete("/:id", protect, async (req, res) => {

    const recipe = await Recipe.findOneAndDelete({
        _id: req.params.id,
        author: req.user.id
    });

    if (!recipe) {

        return res.status(404).json({
            message: "Recipe not found"
        });

    }

    res.json({
        message: "Recipe deleted"
    });

});


// ==============================
// LIKE / UNLIKE
// ==============================

router.post("/:id/like", protect, async (req, res) => {

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {

        return res.status(404).json({
            message: "Recipe not found"
        });

    }


    const i = recipe.likes.findIndex(
        x => x.toString() === req.user.id
    );


    if (i >= 0) {

        recipe.likes.splice(i, 1);

    } else {

        recipe.likes.push(req.user.id);

    }


    await recipe.save();

    res.json({
        likes: recipe.likes.length
    });

});


// ==============================
// ADD COMMENT
// ==============================

router.post("/:id/comments", protect, async (req, res) => {

    try {

        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {

            return res.status(404).json({
                message: "Recipe not found"
            });

        }


        const text = req.body.text?.trim();


        if (!text) {

            return res.status(400).json({
                message: "Comment cannot be empty"
            });

        }


        recipe.comments.push({

            user: req.user.id,

            text: text

        });


        await recipe.save();


        // Get the newly added comment with user name

        await recipe.populate(
            "comments.user",
            "name"
        );


        res.status(201).json(
            recipe.comments[
                recipe.comments.length - 1
            ]
        );

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


export default router;