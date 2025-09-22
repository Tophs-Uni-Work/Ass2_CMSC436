const express = require("express");
const router = express.Router();
const Hiker = require("../models/Hiker");

router.get("/", (_, res, next) => {
    Hiker.find()
        .then((hikers) => {
            res.json(hikers);
        })
        .catch(next);
});

router.get("/:id", (req, res, next) => {
    Hiker.findById(req.params.id)
        .then((hiker) => {
            if (!hiker) {
                return res.status(404).json({ error: "Hiker not found" });
            }
            res.json(hiker);
        })
        .catch(next);
});

router.post("/", (req, res, next) => {
    Hiker.create(req.body)
        .then((hiker) => {
            res.status(201).json(hiker);
        })
        .catch(next);
});

router.put("/:id", (req, res, next) => {
    Hiker.findByIdAndUpdate({ _id: req.params.id }, req.body)
        .then(() => {
            Hiker.findOne({ _id: req.params.id }).then((hiker) => {
                res.send(hiker);
            });
        })
        .catch(next);
});

router.delete("/:id", (req, res, next) => {
    Hiker.findByIdAndDelete(req.params.id)
        .then((hiker) => {
            res.send(hiker);
        })
        .catch(next);
});

module.exports = router;
