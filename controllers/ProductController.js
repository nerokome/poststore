const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, quantity, categoryId } = req.body;

    // Validate name
    if (!name) {
      return res.status(422).json({ error: 'Name is required' });
    }

    // Validate and parse price
    if (!price) {
      return res.status(422).json({ error: 'Price is required' });
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      return res.status(422).json({ error: 'Price must be a positive number' });
    }

    // Validate and parse categoryId
    if (!categoryId) {
      return res.status(422).json({ error: 'categoryId is required' });
    }
    const parsedCategoryId = parseInt(categoryId, 10);
    const category = await prisma.category.findUnique({
      where: { id: parsedCategoryId }
    });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Create product
    const newProduct = await prisma.product.create({
      data: {
        name,
        description,
        price: parsedPrice,
        quantity: parseInt(quantity) ,
        categoryId: parsedCategoryId,
      },
    });

    return res.status(201).json(newProduct);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
