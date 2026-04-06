const express = require("express")

const {createUser, getUser, updateUser, deleteUser} = require("../controllers/employees.controller")

const router = express.Router()

router.route("/create").post(createUser)
router.route("/fetch").get(getUser)
router.route("/update/:id").patch(updateUser)
router.route("/delete/:id").delete(deleteUser)





module.exports = router