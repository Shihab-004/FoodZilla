const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodPartner.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// User Registration Controller
async function registerUser(req, res) {
   
        const { fullName, email, password } = req.body;
        const isUserAlreadyExist = await userModel.findOne({ email});

        if (isUserAlreadyExist) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new userModel({
            fullName,
            email,
            password: hashedPassword
        });

        await newUser.save();

        const token = jwt.sign({
            userId: newUser._id 
        },process.env.JWT_SECRET);

        res.cookie('token', token)

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email
            },
           
        });
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({
        userId: user._id 
    },process.env.JWT_SECRET);

    res.cookie('token', token)

    res.status(200).json({
        message: 'Login successful',
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email
        },
       
    });
}

function logoutUser(req, res) {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}


// Food Partner Registration Controller

async  function registerFoodPartner(req, res) {
    const { name, email, password,phone,address } = req.body;
    const isPartnerAlreadyExist = await foodPartnerModel.findOne({ email });

    if (isPartnerAlreadyExist) {
        return res.status(400).json({ message: 'Food Partner already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newFoodPartner = new foodPartnerModel({   
        name,
        email,
        phone,
        address,
        password: hashedPassword
    });

    await newFoodPartner.save();
    
    const token = jwt.sign({
        foodPartnerId: newFoodPartner._id 
    },process.env.JWT_SECRET);
    res.cookie('token', token)
    
    res.status(201).json({
        message: 'Food Partner registered successfully',
        foodPartner: {
            id: newFoodPartner._id,
            name: newFoodPartner.name,
            email: newFoodPartner.email,
            phone: newFoodPartner.phone,
            address: newFoodPartner.address
        },
       
    });
}

async  function loginFoodPartner(req, res) {
    const { email, password } = req.body;
    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({
        foodPartnerId: foodPartner._id 
    },process.env.JWT_SECRET);

    res.cookie('token', token)

    res.status(200).json({
        message: 'Login successful',
        foodPartner: {
            id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        },
       
    });
}
function logoutFoodPartner(req, res) {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}



module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
};