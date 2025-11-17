const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required:[true,"username is required"],
        trim:true,
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        match:[/^\S+@\S+\.\S+$/,"Please enter valid email address"],
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[6, "password must be at least 6 character long"],
    },
    role:{
        type:String,
        enum:["Admin","Employee","Manager"],
        default:"Employee",
    },
    
},{timestamps:true});

// Hash the password before saving
userSchema.pre("save", async function(next){
    if(this.isModified("password")){
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    }
    next();
});



const User = mongoose.model("User", userSchema);

// User is model, userSchema is a schema, this will create a collection in mongodb

module.exports = User;

// schema = collections structure(document)
// model = collection