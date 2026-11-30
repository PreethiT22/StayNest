const mongoose=require('mongoose');

const Schema=mongoose.Schema;
const Review = require("./reviews.js");

const listingSchema= new Schema({
    title:{
        type : String,
        required:true,
    },
    description : String,
    image:{
        
           filename: {
            type: String
        },
        url: {
            type: String,
            set : (v)=> v===""?"https://www.google.com/search?sca_esv=624f9524bf7eea25&sxsrf=APpeQnvvE-zYBszkvjtpZ4kaDAzvnku3zw:1789289970859&udm=2&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8c4u0nXx4bEIpwm1lnNH832VTJOOCxW_fyN-Q_ezyf8gKCPb62Sv4Y60wQDsMxJw_GPIZkctzkqISrBUBua3GiJIjh8IRroSNezMMF2EeDIrdeqPxJKLE5gAlWntdKcZzFinimQ1kkNZhii17g_OZFL_vt7PH0IfcwzGQgTGti-dS26JuZtgycb8sFozIpt6dNXhSeXg&q=copyright+free+images&sa=X&sqi=2&ved=2ahUKEwizx_PImOuWAxXHWHADHWqAKRIQtKgLegQIGBAB&biw=767&bih=826&dpr=1.25#sv=CAMSURoyKhBlLTRaNFM4SFlhUDlLN3BNMg40WjRTOEhZYVA5SzdwTToOaXoxaXV3aERScmVtY00gBCoXCgFzEhBlLTRaNFM4SFlhUDlLN3BNGAEwARgHIIG5k5sKSggQARgBIAEoAQ":v
        },
       
    },
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
});
listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}})
    }
})
const Listing=mongoose.model("Listings",listingSchema);
module.exports = Listing;