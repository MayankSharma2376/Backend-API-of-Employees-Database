const User = require("../models/employees.model")


const createUser = async(req, res)=>{
    try{
        const {firstname, lastname, age, gender, designation, address, salary} = req.body
        if(!firstname || !lastname || !gender || !designation || !address || !salary || age === undefined){
            res.status(400).json({
                message: "All Fields are Required"
            })
        }


        const employee = await User.create({
            firstname,
            lastname,
            age,
            gender,
            designation,
            address,
            salary
        })

        res.status(201).json({
            message: "User Created Successfully", employee
        })

    }catch(err){
        console.log(err)
        res.status(500).json({
            message: "Internal Server Error"
        })

    }
}


const getUser = async(req, res)=>{
    try{
        const fetchUser = await User.find()

        res.status(200).json(fetchUser)

    }catch(err){
        res.status(500).json({
            message: "Internal Server Error", err
        })

    }
}



const updateUser = async(req, res)=>{
    try{
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({
                message: "No Data Provided for Update"
            })
        }

        const user = await User.findByIdAndUpdate(req.params.id, req.body,{
            new: true
        })

        if(!user){
            return res.status(400).json({
                message: "User Not Found"
            })
        }

        res.status(200).json({
            message: "User Updated Successfully"
        })

    }catch(err){
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}


const deleteUser = async(req, res)=>{
    try{
        const deleteUser = await User.findByIdAndDelete(req.params.id)
        if(!deleteUser){
            res.status(400).json({
                message: "User Not Found"
            })
        }

        res.status(200).json({
            message: "User Deleted Successfully"
        })

    }catch(err){
        res.status(500).json({
            message: "Internal Server Error", err
        })

    }
}


module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser
    
}