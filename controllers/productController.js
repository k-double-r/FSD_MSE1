const Product = require("../models/Product")

// Add Product
exports.addProduct = async(req,res)=>{
    try{
        const product = new Product(req.body)
        await product.save()

        res.status(201).json(product)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Get All Products
exports.getProducts = async(req,res)=>{
    try{
        const products = await Product.find()
        res.status(200).json(products)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Get Product By ID
exports.getProductById = async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id)

        if(!product){
            return res.status(404).json({message:"Product not found"})
        }

        res.status(200).json(product)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Update Product
exports.updateProduct = async(req,res)=>{
    try{

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.status(200).json(product)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Delete Product
exports.deleteProduct = async(req,res)=>{
    try{

        await Product.findByIdAndDelete(req.params.id)

        res.status(200).json({message:"Product deleted"})

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Search Product
exports.searchProduct = async(req,res)=>{
    try{

        const name = req.query.name

        const products = await Product.find({
            productName:{$regex:name,$options:"i"}
        })

        res.status(200).json(products)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}


// Filter by Category
exports.filterByCategory = async(req,res)=>{
    try{

        const cat = req.query.cat

        const products = await Product.find({category:cat})

        res.status(200).json(products)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}