let items = [
    {
        id: 1,
        title: "My first note",
        type: "note",
        content: "Learning Node.js"
    },
    {
        id: 2,
        title: "Google",
        type: "link",
        content: "https://www.google.com"
    }
];


const validateItem = (body) => {
    const { title, type, content } = body;

    if (!title || !title.trim()) {
        return "Title is required";
    }

    if (title.trim().length >= 100) {
        return "Title must be less than 100 characters";
    }

    if (!["note", "link"].includes(type)) {
        return "Type must be note or link";
    }

    if (type === "link") {
        if (typeof content !== "string" || !content.startsWith("http")) {
            return "Link content must start with http";
        }
    }

    return null;
};





exports.getAllItems = (req, res) => {
    let result = items;

    if (req.query.type) {
        result = items.filter(item => item.type === req.query.type);
    }

    res.status(200).json(result);
};









exports.getOneItem = (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

   
   
    if (!item) {
       
        return res.status(404).json({
            message: "Item not found"
        });
   
    }

   
    res.status(200).json(item);
};










exports.createItem = (req, res) => {
    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const newItem = {
        id: items.length > 0
            ? Math.max(...items.map(item => item.id)) + 1
            : 1,
        title: req.body.title.trim(),
        type: req.body.type,
        content: req.body.content || ""
    };

    items.push(newItem);

    res.status(201).json({
        message: "Item created successfully",
        item: newItem
    });
};





exports.updateItem = (req, res) => {
    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    item.title = req.body.title.trim();
    item.type = req.body.type;
    item.content = req.body.content || "";

    res.status(200).json({
        message: "Item updated successfully",
        item
    });
};


exports.deleteItem = (req, res) => {
    const id = Number(req.params.id);

    const itemIndex = items.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({ message: "Item not found" });
    }

    const deletedItem = items.splice(itemIndex, 1);

    res.status(200).json({
        message: "Item deleted successfully",
        item: deletedItem[0]
    });
};