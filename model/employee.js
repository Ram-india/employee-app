const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  name: {
    type: String,
    required: [true, "Employee name is required"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
  },
  dob: {
    type: Date,
    required: [true, "Date of birth is required"]
  },
  address: {
    type: String,
    required: [true, "Address is required"]
  },
  mobile: {
    type: String,
    required: [true, "Mobile number is required"],
    unique: true,
    match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"]
  },
  aadhaar: {
    type: String,
    required: [true, "Aadhaar number is required"],
    unique: true,
    match: [/^\d{12}$/, "Aadhaar number must be 12 digits"]
  },
  pan: {
    type: String,
    unique: true,
    match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Please enter a valid PAN number (e.g., ABCDE1234F)"]
  },
  uan: {
    type: String,
    unique: true,
    match: [/^\d{12}$/, "UAN must be a 12-digit number"]
  },
  esi: {
    type: String,
    unique: true,
    match: [/^\d{10}$/, "ESI number must be a 10-digit number"]
  },
  bank: {
    type: String,
    required: [true, "Bank name is required"]
  },
  accountNumber: {
    type: String,
    required: [true, "Bank account number is required"],
    unique: true,
    match: [/^\d{9,18}$/, "Account number must be between 9 and 18 digits"]
  },
  ifscCode: {
    type: String,
    required: [true, "IFSC code is required"],
    match: [/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code format (e.g., SBIN0001234)"]
  },
  position: {
    type: String,
    required: [true, "Position is required"]
  },
  tender: {
    type: String,
    required: [true, "Tender or project name is required"]
  },
  hireDate: {
    type: Date,
    default: Date.now
  },
  employeeCode: {
    type: String,
    unique: true
  },
  photo: {
    type: String, // store file name or image URL
    default: null
  },
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
  }
});

//  Auto-generate employee code before saving
employeeSchema.pre('save', async function (next) {
  if (this.isNew && !this.employeeCode) {
    try {
      const lastEmployee = await mongoose.model('employee').findOne().sort({ _id: -1 });
      let nextNumber = 1;
      if (lastEmployee && lastEmployee.employeeCode) {
        const lastNumber = parseInt(lastEmployee.employeeCode.replace('EMP', ''), 10);
        nextNumber = lastNumber + 1;
      }
      this.employeeCode = 'EMP' + nextNumber.toString().padStart(3, '0');
      next();
    } catch (error) {
      next(error);
    }
  } else {
    next();
  }
});

const Employee = mongoose.model('employee', employeeSchema);

module.exports = Employee;