import mongoose, {Schema} from "mongoose";

const productSchema = new Schema(
    {
        productName: String,
        price: String,
        img: String,
        adminEmail: String


    },
    {timestamps: true}
)

const Product = mongoose.models.Product || mongoose.model('Product',productSchema)
export default Product