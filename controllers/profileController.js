import User from "../models/userModel";


//api endpoint to update user profile
export async function updateUserProfile(req,res){
        const { name , id } = req.body;
    try {
        const updateduser = await User.findById(id);
        if(!updateduser){
            return  res.status(500).send({
                success:false,
                message: "user not found",
                
            });
        }

        //update user name
        updateduser.name = name;
        //save user
        await updateduser.save();

         res.status(201).send({
            success: true,
            message: "user name updated successfully",
            updateduser
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message: "update user api failed",
            error
        });
    }
    
}

//api endpoint to delete user 
export async function deleteUserProfile(req,res){
        const { id } = req.body;
    try {
         await User.findByIdAndDelete(id);

          res.status(201).send({
            success: true,
            message: "Deleted user succesfully",
           
          });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message: "delete user api failed",
            error
        });
    }
}

//api endpoint to logout user profile
export async function logOutUser(req,res){
    const {id} = req.body;
    try {
       
       if (!id) {
        return res.status(400).json({ 
            success: false,
            message: 'userId is required'
          });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ 
                success: false,
                message: 'User not found' 
            });
        }

        // Invalidate the token 
        user.token = null;
        await user.save();

        res.status(201).send({ 
            success: false,
            message: 'User logged out successfully' 
        });
    
  
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message: "logout api failed",
            error
        });
    }
}