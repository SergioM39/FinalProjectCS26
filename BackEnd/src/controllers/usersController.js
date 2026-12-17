const UserModel = require("../models/usersModel");

const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send({ message: "Error retrieving users", error });
  }
};

const addNewUser = async (req, res) => {
  try {
    const userData = req.body;
    await UserModel.create(userData);
    res.status(201).send({ message: "User added successfully" });
  } catch (error) {
    res.status(500).send({ message: "Error adding user", error });
  }
};

const getUserById = async (req, res) => {
  try {
    const userId = req.payload._id;
    const user = await UserModel.findById(userId);
    if (user) {
      res.status(200).send(user);
    } else {
      res.status(404).send({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).send({ message: "Error retrieving user", error });
  }
};

const updateUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const updatedData = req.body;
    const updatedUser = await UserModel.findByIdAndUpdate(userId, updatedData, {
      new: true,
    });
    if (updatedUser) {
      res
        .status(200)
        .send({ message: "User updated successfully", user: updatedUser });
    } else {
      res.status(400).send({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "Error updating user" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const deletedUser = await UserModel.findByIdAndDelete(userId);
    if (deletedUser) {
      res.status(200).send({ message: "User deleted successfully" });
    } else {
      res.status(404).send({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).send({ message: "Error deleting user", error });
  }
};

module.exports = {
  getAllUsers,
  addNewUser,
  getUserById,
  updateUser,
  deleteUser
};
