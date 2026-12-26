const express = require("express");
const router = express.Router();


const {getAllItems,getOneItem,createItem,updateItem,deleteItem} = require("../controllers/itemsController"); 



router.get("/allitems", getAllItems);


router.get("/item/:id", getOneItem);


router.post("/item", createItem);


router.put("/item/:id", updateItem);


router.delete("/item/:id", deleteItem);

module.exports = router;
