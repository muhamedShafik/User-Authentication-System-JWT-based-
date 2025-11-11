const express = require("express")
const { authMiddleware } = require("../middleware/authMiddleware")
const router = express.Router()
router.get("/profiles",authMiddleware,(req,res)=>{
    res.send({
        msg:"hello world"
    })
})


module.exports = router