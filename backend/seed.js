require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

async function seed() {
  try {
    await connectDB();

    // Seed at least 3 hubs (including one non-operational hub)
    await Hub.deleteMany({});
    const hubs = await Hub.insertMany([
      {
        name: 'Ahmedabad Central Hub',
        city: 'Ahmedabad',
        pincode: '380001',
        isOperational: true,
      },
      {
        name: 'Surat Ring Road Hub',
        city: 'Surat',
        pincode: '395002',
        isOperational: true,
      },
      {
        name: 'Vadodara Express Hub',
        city: 'Vadodara',
        pincode: '390001',
        isOperational: true,
      },
      {
        name: 'Rajkot Maintenance Hub',
        city: 'Rajkot',
        pincode: '360001',
        isOperational: false,
      },
    ]);
    console.log(`Seeded ${hubs.length} hubs (1 non-operational)`);

    // Ensure a sample agent and sample customer exist for testing
    const existingAgent = await Customer.findOne({ email: 'agent@swiftparcel.com' });
    if (!existingAgent) {
      const hashedPassword = await bcrypt.hash('agent123', 10);
      await Customer.create({
        name: 'Ravi Agent',
        email: 'agent@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543210',
        role: 'agent',
      });
      console.log('Seeded agent account: agent@swiftparcel.com / agent123');
    }

    const existingCustomer = await Customer.findOne({ email: 'customer@swiftparcel.com' });
    if (!existingCustomer) {
      const hashedPassword = await bcrypt.hash('customer123', 10);
      await Customer.create({
        name: 'Deep Customer',
        email: 'customer@swiftparcel.com',
        password: hashedPassword,
        phone: '9876501234',
        role: 'customer',
      });
      console.log('Seeded customer account: customer@swiftparcel.com / customer123');
    }

    await mongoose.connection.close();
    console.log('Seeding completed');
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
