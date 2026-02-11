import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import usermodel from '../model/usermodel.js';

export const register = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        res.json({
            message: "missing filed"
        })
    }

    const extistingUser =await usermodel.findOne({ email });
    if (extistingUser) {
        res.json({
            mess: "user already "
        })
    }

    const hashpassword =await bcrypt.hash(password, 10);

    const user = await usermodel.create({
        name,
        email,
        password: hashpassword,
        role
    })

    res.json({
        message: `${user.name} register successfully`
    })
}
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "fields are required"
            });
        }

        const user = await usermodel.findOne({ email });
        if (!user) {
            return res.status(404).json({
                mess: "user not found"
            });
        }
       
        if(user.status === "blocked"){
            return res.status(403).json({
                mess:"Your Account is Blocked by Admin"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                mess: "invalid password"
            });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            "secret123",
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            mess: "login successfully"
        });

    } catch (error) {
        return res.status(500).json({
            mess: error.message
        });
    }
};

