const mongoose = require("mongoose");
const Review = require("../models/Review");
const Product = require("../models/product");


// ==========================================
// UPDATE PRODUCT RATING
// ==========================================
const updateProductRating = async (productId) => {

  const result = await Review.aggregate([
    {
      $match: {
        product: new mongoose.Types.ObjectId(productId),
      },
    },
    {
      $group: {
        _id: "$product",
        averageRating: {
          $avg: "$rating",
        },
        numReviews: {
          $sum: 1,
        },
      },
    },
  ]);


  if (result.length > 0) {

    await Product.findByIdAndUpdate(productId, {
      rating: Number(result[0].averageRating.toFixed(2)),
      numReviews: result[0].numReviews,
    });

  } else {

    await Product.findByIdAndUpdate(productId, {
      rating: 0,
      numReviews: 0,
    });

  }
};



// ==========================================
// ADD REVIEW
// ==========================================
const addReview = async (req, res) => {

  try {

    const { productId, rating, comment } = req.body;


    if (!mongoose.Types.ObjectId.isValid(productId)) {

      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });

    }


    if (
      rating === undefined ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {

      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });

    }


    if (!comment || comment.trim() === "") {

      return res.status(400).json({
        success: false,
        message: "Comment is required",
      });

    }


    const product = await Product.findById(productId);


    if (!product) {

      return res.status(404).json({
        success: false,
        message: "Product not found",
      });

    }



    const alreadyReviewed = await Review.findOne({
      user: req.user.id,
      product: productId,
    });



    if (alreadyReviewed) {

      return res.status(400).json({
        success: false,
        message: "You already reviewed this product",
      });

    }



    const review = await Review.create({

      user: req.user.id,
      product: productId,
      rating: Number(rating),
      comment: comment.trim(),

    });



    await updateProductRating(productId);



    res.status(201).json({

      success: true,
      message: "Review added successfully",
      data: review,

    });


  } catch (error) {

    res.status(500).json({

      success:false,
      error:error.message,

    });

  }

};




// ==========================================
// GET PRODUCT REVIEWS
// ==========================================
const getProductReviews = async (req,res)=>{

  try {


    const {productId}=req.params;



    const reviews = await Review.find({
      product:productId
    })
    .populate("user","name email")
    .sort({createdAt:-1});



    const product = await Product.findById(productId);



    res.status(200).json({

      success:true,
      count:reviews.length,
      averageRating:product?.rating || 0,
      data:reviews,

    });



  } catch(error){

    res.status(500).json({

      success:false,
      error:error.message,

    });

  }

};




// ==========================================
// GET ALL REVIEWS (ADMIN)
// ==========================================
const getAllReviews = async(req,res)=>{

  try{


    const reviews = await Review.find()

    .populate("user","name email")

    .populate("product","name price")

    .sort({
      createdAt:-1
    });



    res.status(200).json({

      success:true,
      count:reviews.length,
      data:reviews,

    });



  }catch(error){


    res.status(500).json({

      success:false,
      error:error.message,

    });


  }

};





// ==========================================
// UPDATE REVIEW
// ==========================================
const updateReview = async(req,res)=>{

try{

const review = await Review.findById(req.params.reviewId);



if(!review){

return res.status(404).json({

success:false,
message:"Review not found"

});

}



if(review.user.toString() !== req.user.id){

return res.status(403).json({

success:false,
message:"Not allowed"

});

}



review.rating = req.body.rating || review.rating;

review.comment = req.body.comment || review.comment;



await review.save();



await updateProductRating(review.product);



res.status(200).json({

success:true,
message:"Review updated successfully",
data:review

});



}catch(error){

res.status(500).json({

success:false,
error:error.message

});

}

};






// ==========================================
// DELETE REVIEW
// ==========================================
const deleteReview = async(req,res)=>{

try{


const review = await Review.findById(req.params.reviewId);



if(!review){

return res.status(404).json({

success:false,
message:"Review not found"

});

}



if(review.user.toString() !== req.user.id){

return res.status(403).json({

success:false,
message:"Not allowed"

});

}



const productId = review.product;



await review.deleteOne();



await updateProductRating(productId);



res.status(200).json({

success:true,
message:"Review deleted successfully"

});



}catch(error){


res.status(500).json({

success:false,
error:error.message

});


}

};






// ==========================================
// EXPORTS
// ==========================================
module.exports = {

addReview,
getProductReviews,
getAllReviews,
updateReview,
deleteReview,

};