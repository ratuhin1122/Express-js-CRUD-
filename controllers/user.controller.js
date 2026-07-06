import User from "../models/user.model.js";

// @desc    Get all users
// @route   GET /api/users
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Users not fetched",
            error: error.message,
        });
    }
};

// @desc    Get single user by userName
// @route   GET /api/user/:userName
export const getUserByUserName = async (req, res) => {
    try {
        const user = await User.findOne({ userName: req.params.userName });
        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "User not fetched",
            error: error.message,
        });
    }
};

// @desc    Create a new user
// @route   POST /api/create
export const createUser = async (req, res) => {
    try {
        let { name, email, userName } = req.body;
        const newUser = await User.create({ name, email, userName });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "User not created",
            error: error.message,
        });
    }
};

// @desc    Update user by userName
// @route   PUT /api/update/:userName
export const updateUser = async (req, res) => {
    try {
        let { userName } = req.params;
        let { name, email } = req.body;
        const user = await User.findOneAndUpdate(
            { userName },
            { name, email },
            { new: true }
        );
        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "User not updated",
            error: error.message,
        });
    }
};

// @desc    Delete user by userName
// @route   DELETE /api/delete/:userName
export const deleteUser = async (req, res) => {
    try {
        let { userName } = req.params;
        await User.findOneAndDelete({ userName });
        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "User not deleted",
            error: error.message,
        });
    }
};
