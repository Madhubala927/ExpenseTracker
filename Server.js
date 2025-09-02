const express = require("express")
const mongoose=require("mongoose")
const app=express()
const cors=require("cors")
const PORT=5050;

app.use(express.json());   //if cannot destructure occurs use app.use(express.json())
app.use(cors())


mongoose.connect("mongodb+srv://mb9618951_db_user:12345@cluster0.mslmzzj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("connected to MongoDB")
})
.catch((error)=>{
    console.log(error)
})

const expenseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
})

app.post("/post",async(req,res)=>{
    try {
        const {title,amount}=req.body
        const NewExpense= new Expense({
            title,amount
        })
        await NewExpense.save()
        res.json({message:"expense created successfully",Expense:NewExpense})
    } catch (error) {
        res.send({message:"error creating expense",error:error.message})
    }
})

app.get("/get",async(req,res)=>{
try {
    const expenses= await Expense.find();
    res.json({message:"expense retrived successfully" , expenses})
} catch (error) {
    res.json({message:"error in retriving expense" })
}

})

// DELETE - remove expense by id
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
     await Expense.findByIdAndDelete(id);
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.json({ message: "Error deleting expense", error: error.message });
  }
})




const Expense=mongoose.model("Expense",expenseSchema)
module.exports=Expense

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})




