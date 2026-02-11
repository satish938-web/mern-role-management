import { Router } from "express";
import { authentication, authorization } from "../middleware/authmiddleware.js";
import { addUserByAdmin, blockUser, profile, unblockUser } from "../controller/admincontroller.js";
const router=Router();
router.post("/add-user",authentication,authentication("admin"),addUserByAdmin)
router.put("/block-user/:userId",
    authentication,
    authorization('admin'),
    blockUser
)

router.put("/unblock-user/:userId",
    authentication,
    authorization("admin"),
    unblockUser
)
router.get("/profile",authentication,authorization("user"),profile)
router.get("/dashboard",authentication,authorization("admin"),(req,res)=>{
    res.json(
        {
            mess:"Welcome Admin"
        }
    )
})

export default router