const express = require("express");
const router = express.Router();


const {getAllItems,getOneItem,createItem,updateItem,deleteItem} = require("../controllers/itemsController"); 

const items = [
  {
    id: 1,
    title: "First Note",
    type: "note",
    content: "I am learning backend development"
  },
  {
    id: 2,
    title: "the curve student portal",
    type: "link",
    content: "https://the curve student portal.com"
  },
  {
    id: 3,
    title: "Second Note",
    type: "note",
    content: "working on my first internship project"
  },
  {
    id: 4,
    title: "Node.js Website",
    type: "link",
    content: "https://nodejs.org"
  }
];


router.get("/allitem", (req, res) => {
  const type = req.query.type;

  if (type) {
    const filteredItems = items.filter(
      (items) => items.type === type
    );

    return res.status(200).json(filteredItems);
  }

  res.status(200).json(items);
});


router.get("/items/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = items.find((items) => items.id === id);

  if (!item) {
    return res.status(404).json({
      error: "Item not found"
    });
  }

  res.status(200).json(item);
});


router.get("/stats", (req, res) => {
  const notes = items.filter(
    (items) => items.type === "note"
  ).length;

  const links = items.filter(
    (items) => items.type === "link"
  ).length;

  res.status(200).json({
    totalItems: items.length,
    totalNotes: notes,
    totalLinks: links
  });
});



router.get("/allitems", getAllItems);


router.get("/item/:id", getOneItem);


router.post("/item", createItem);


router.put("/item/:id", updateItem);


router.delete("/item/:id", deleteItem);

module.exports = router;
