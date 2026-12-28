const fs = require("fs/promises");
const path = require("path");

const dataPath = path.join(__dirname, "../data.json");

const readItems = async () => {
    const data = await fs.readFile(dataPath, "utf-8");
    return JSON.parse(data);
};

const writeItems = async (items) => {
    await fs.writeFile(dataPath, JSON.stringify(items, null, 2));
};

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

exports.getAllItems = async (req, res, next) => {
    try {
        let result = await readItems();

        if (req.query.type) {
            result = result.filter(item => item.type === req.query.type);
        }

        if (req.query.search) {
            const term = req.query.search.toLowerCase();
            result = result.filter(item => item.title.toLowerCase().includes(term));
        }

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
        const total = result.length;
        const offset = (page - 1) * limit;
        const items = result.slice(offset, offset + limit);

        res.status(200).json({
            page,
            limit,
            total,
            items
        });
    } catch (err) {
        next(err);
    }
};

exports.getOneItem = async (req, res, next) => {
    try {
        const items = await readItems();
        const id = Number(req.params.id);
        const item = items.find(item => item.id === id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json(item);
    } catch (err) {
        next(err);
    }
};

exports.createItem = async (req, res, next) => {
    try {
        const error = validateItem(req.body);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const items = await readItems();

        const newItem = {
            id: items.length > 0
                ? Math.max(...items.map(item => item.id)) + 1
                : 1,
            title: req.body.title.trim(),
            type: req.body.type,
            content: req.body.content || ""
        };

        items.push(newItem);
        await writeItems(items);

        res.status(201).json({
            message: "Item created successfully",
            item: newItem
        });
    } catch (err) {
        next(err);
    }
};

exports.updateItem = async (req, res, next) => {
    try {
        const items = await readItems();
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

        await writeItems(items);

        res.status(200).json({
            message: "Item updated successfully",
            item
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteItem = async (req, res, next) => {
    try {
        const items = await readItems();
        const id = Number(req.params.id);
        const itemIndex = items.findIndex(item => item.id === id);

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Item not found" });
        }

        const deletedItem = items.splice(itemIndex, 1);
        await writeItems(items);

        res.status(200).json({
            message: "Item deleted successfully",
            item: deletedItem[0]
        });
    } catch (err) {
        next(err);
    }
};
