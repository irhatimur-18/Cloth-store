const Product = require("../models/product");

// ==================== CREATE PRODUCT ====================

const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      price,
      description,
      category,
      brand,
      color,
      sizes,
      stock,
      featured,
    } = req.body;

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : "";

    const newProduct = await Product.create({
      name,
      price,
      description,
      category,
      brand,
      color,
      sizes,
      stock,
      image,
      featured,
    });

    return res.status(201).json({
      success: true,
      message: "Product Added Successfully!",
      data: newProduct,
    });
  } catch (error) {
    next(error);
  }
};

// ==================== GET ALL PRODUCTS ====================

const getAllProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      brand,
      color,
      size,
      minPrice,
      maxPrice,
      featured,
      sort,
      page = 1,
      limit = 100,
    } = req.query;

    const query = {};

    // ==================== SEARCH ====================

    if (search !== undefined) {
      const trimmedSearch = search.trim();

      if (!trimmedSearch) {
        return res.status(400).json({
          success: false,
          message: "Search cannot be empty",
        });
      }

      if (trimmedSearch.length > 100) {
        return res.status(400).json({
          success: false,
          message: "Search query is too long",
        });
      }

      const escapedSearch = trimmedSearch.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      query.$or = [
        {
          name: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          brand: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
      ];
    }

    // ==================== FILTERS ====================

    if (category !== undefined) {
      query.category = category.trim();
    }

    if (brand !== undefined) {
      query.brand = brand.trim();
    }

    if (color !== undefined) {
      query.color = color.trim();
    }

    if (size !== undefined) {
      query.sizes = size.trim();
    }

    // ==================== PRICE FILTER ====================

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};

      let min;
      let max;

      if (minPrice !== undefined) {
        min = Number(minPrice);

        if (!Number.isFinite(min) || min < 0) {
          return res.status(400).json({
            success: false,
            message: "Invalid minimum price",
          });
        }

        query.price.$gte = min;
      }

      if (maxPrice !== undefined) {
        max = Number(maxPrice);

        if (!Number.isFinite(max) || max < 0) {
          return res.status(400).json({
            success: false,
            message: "Invalid maximum price",
          });
        }

        query.price.$lte = max;
      }

      if (
        min !== undefined &&
        max !== undefined &&
        min > max
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Minimum price cannot be greater than maximum price",
        });
      }
    }

    // ==================== FEATURED ====================

    if (featured !== undefined) {
      if (
        featured !== "true" &&
        featured !== "false"
      ) {
        return res.status(400).json({
          success: false,
          message: "Featured must be true or false",
        });
      }

      query.featured = featured === "true";
    }

    // ==================== SORT ====================

    let sortOption = {};

    switch (sort) {
      case "priceLow":
        sortOption.price = 1;
        break;

      case "priceHigh":
        sortOption.price = -1;
        break;

      case "rating":
        sortOption.rating = -1;
        break;

      case "oldest":
        sortOption.createdAt = 1;
        break;

      case "newest":
      case undefined:
        sortOption.createdAt = -1;
        break;

      default:
        return res.status(400).json({
          success: false,
          message:
            "Invalid sort option. Use priceLow, priceHigh, rating, oldest, or newest",
        });
    }

    // ==================== PAGINATION ====================

    const currentPage = Number(page);
    const perPage = Number(limit);

    if (
      !Number.isInteger(currentPage) ||
      currentPage < 1
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Page must be a valid number greater than 0",
      });
    }

    if (
      !Number.isInteger(perPage) ||
      perPage < 1 ||
      perPage > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 100",
      });
    }

    const skip = (currentPage - 1) * perPage;

    // ==================== DATABASE ====================

    const totalProducts =
      await Product.countDocuments(query);

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(perPage)
      .lean();

    // ==================== RESPONSE ====================

    return res.status(200).json({
      success: true,
      totalProducts,
      currentPage,
      totalPages: Math.ceil(
        totalProducts / perPage
      ),
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ==================== GET SINGLE PRODUCT ====================

const getSingleProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (
      !id ||
      !/^[0-9a-fA-F]{24}$/.test(id)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// ==================== UPDATE PRODUCT ====================

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (
      !id ||
      !/^[0-9a-fA-F]{24}$/.test(id)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const allowedFields = [
      "name",
      "price",
      "description",
      "category",
      "brand",
      "color",
      "sizes",
      "stock",
      "featured",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // ==================== PRICE ====================

    if (updateData.price !== undefined) {
      const price = Number(updateData.price);

      if (
        !Number.isFinite(price) ||
        price < 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Price must be a valid number greater than or equal to 0",
        });
      }

      updateData.price = price;
    }

    // ==================== STOCK ====================

    if (updateData.stock !== undefined) {
      const stock = Number(updateData.stock);

      if (
        !Number.isInteger(stock) ||
        stock < 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Stock must be a valid integer greater than or equal to 0",
        });
      }

      updateData.stock = stock;
    }

    // ==================== FEATURED ====================

    if (updateData.featured !== undefined) {
      if (
        updateData.featured !== true &&
        updateData.featured !== false &&
        updateData.featured !== "true" &&
        updateData.featured !== "false"
      ) {
        return res.status(400).json({
          success: false,
          message: "Featured must be true or false",
        });
      }

      if (
        typeof updateData.featured === "string"
      ) {
        updateData.featured =
          updateData.featured === "true";
      }
    }

    // ==================== NAME ====================

    if (updateData.name !== undefined) {
      if (
        typeof updateData.name !== "string" ||
        !updateData.name.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Product name cannot be empty",
        });
      }

      updateData.name =
        updateData.name.trim();
    }

    // ==================== DESCRIPTION ====================

    if (
      updateData.description !== undefined
    ) {
      if (
        typeof updateData.description !==
        "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Description must be a valid text",
        });
      }

      updateData.description =
        updateData.description.trim();
    }

    // ==================== IMAGE ====================

    if (req.file) {
      updateData.image =
        `/uploads/${req.file.filename}`;
    }

    // ==================== EMPTY UPDATE ====================

    if (
      Object.keys(updateData).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "No update data provided",
      });
    }

    // ==================== UPDATE ====================

    const updatedProduct =
      await Product.findByIdAndUpdate(
        id,
        {
          $set: updateData,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Product Updated Successfully!",
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// ==================== DELETE PRODUCT ====================

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (
      !id ||
      !/^[0-9a-fA-F]{24}$/.test(id)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const deletedProduct =
      await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Product Deleted Successfully!",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};