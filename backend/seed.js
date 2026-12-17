import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import connectDB from "./config/db.js";

import User from "./models/UserSchema.js";
import Doctor from "./models/DoctorSchema.js";
import Departments from "./models/Departments.js";


// ==================================================
// Load Environment Variables
// ==================================================

dotenv.config();


// ==================================================
// Seed Database
// ==================================================

const seedDatabase = async () => {

  try {

    // Connect to MongoDB
    await connectDB();


    // ==================================================
    // Clear Existing Seed Data
    // ==================================================

    await Doctor.deleteMany({});
    await Departments.deleteMany({});

    // Delete only the demo users created by this seed
    await User.deleteMany({
      email: {
        $in: [
          "admin@example.com",
          "user@example.com"
        ]
      }
    });


    // ==================================================
    // Create Departments
    // ==================================================

    const departments = await Departments.insertMany([

      {
        name: "Cardiology",
        description:
          "Specialized medical care for heart and cardiovascular conditions.",
        image: "departments-1.jpg"
      },

      {
        name: "Pediatrics",
        description:
          "Medical care and treatment for infants, children and adolescents.",
        image: "departments-2.jpg"
      },

      {
        name: "Neurology",
        description:
          "Diagnosis and treatment of disorders affecting the nervous system.",
        image: "departments-3.jpg"
      },

      {
        name: "Dermatology",
        description:
          "Medical diagnosis and treatment of skin, hair and nail conditions.",
        image: "departments-4.jpg"
      }

    ]);


    // ==================================================
    // Get Department IDs
    // ==================================================

    const cardiology = departments.find(
      (department) => department.name === "Cardiology"
    );

    const pediatrics = departments.find(
      (department) => department.name === "Pediatrics"
    );

    const neurology = departments.find(
      (department) => department.name === "Neurology"
    );

    const dermatology = departments.find(
      (department) => department.name === "Dermatology"
    );


    // ==================================================
    // Create Doctors
    // ==================================================

    await Doctor.insertMany([

      {
        name: "Dr. Ahmed Hassan",
        department: cardiology._id,
        image: "doctor-5.png",
        description:
          "Experienced cardiologist specialized in cardiovascular diagnosis and treatment.",
        experienceYears: 12
      },

      {
        name: "Dr. Mohamed Ali",
        department: cardiology._id,
        image: "doctor-7.jpg",
        description:
          "Cardiology specialist providing comprehensive heart care and follow-up.",
        experienceYears: 9
      },

      {
        name: "Dr. Sara Mohamed",
        department: pediatrics._id,
        image: "doctor-6.jpg",
        description:
          "Pediatrician specialized in child healthcare, diagnosis and treatment.",
        experienceYears: 8
      },

      {
        name: "Dr. Omar Khaled",
        department: neurology._id,
        image: "doctor-8.jpg",
        description:
          "Neurologist specialized in diagnosis and management of neurological disorders.",
        experienceYears: 11
      },

      {
        name: "Dr. Nour Ahmed",
        department: dermatology._id,
        image: "doctor-9.jpg",
        description:
          "Dermatologist specialized in skin, hair and nail conditions.",
        experienceYears: 7
      }

    ]);


    // ==================================================
    // Hash Demo User Passwords
    // ==================================================

    const adminPassword = await bcrypt.hash(
      "Admin123",
      10
    );

    const userPassword = await bcrypt.hash(
      "User123",
      10
    );


    // ==================================================
    // Create Demo Users
    // ==================================================

    await User.insertMany([

      {
        name: "System Admin",
        email: "admin@example.com",
        password: adminPassword,
        role: "admin"
      },

      {
        name: "Test User",
        email: "user@example.com",
        password: userPassword,
        role: "user"
      }

    ]);


    // ==================================================
    // Success Message
    // ==================================================

    console.log("====================================");
    console.log("Database seeded successfully");
    console.log("====================================");

    console.log(`Departments created: ${departments.length}`);
    console.log("Doctors created: 5");
    console.log("Demo users created: 2");

    console.log("------------------------------------");
    console.log("Admin:");
    console.log("Email: admin@example.com");
    console.log("Password: Admin123");

    console.log("------------------------------------");
    console.log("User:");
    console.log("Email: user@example.com");
    console.log("Password: User123");
    console.log("====================================");


  } catch (error) {

    console.error("Seed error:", error);

  } finally {

    // Close MongoDB connection
    await mongoose.connection.close();

    console.log("MongoDB connection closed");

  }

};


// ==================================================
// Run Seed
// ==================================================

seedDatabase();