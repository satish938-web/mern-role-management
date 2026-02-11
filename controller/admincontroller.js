import usermodel from "../model/usermodel.js";
import bcrypt from "bcryptjs";
export const profile = async (req,res)=>{
    res.json({
        mess:`welcome ${req.user.role} to profile `
    })
}

export const blockUser = async (req,res)=>{
    try {
        const { userId}=req.params;
        const user =await usermodel.findByIdAndUpdate(
            userId,
            {status:"blocked"},
            {new:true}
        )

        if(!user){
            return res.status(404).json({
                mess:"user not found"
            })
        }

        return res.json({
            mess:"user blocked successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            mess:error.message
        })
    }
}

export const unblockUser = async (req,res)=>{
    try {
        const {userId} = req.params;

        const user = await usermodel.findByIdAndUpdate(
            userId,
            {status:"active"},
            {new:true}
        )

        if(!user){
            return res.status(404).json({
                mess:"User not found"
            })
        }
        return res.json({
            mess:"user unblocked successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            mess:error.message
        })
    }
}

import bcrypt from "bcryptjs";

export const addUserByAdmin = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                mess: "all fields are required"
            });
        }

        const exists = await usermodel.findOne({ email });
        if (exists) {
            return res.status(409).json({
                mess: "user already exists"
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const user = await usermodel.create({
            name,
            email,
            password: hashpassword,
            role: role || "user"
        });

        return res.status(201).json({
            mess: "user created successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            mess: error.message
        });
    }
};
