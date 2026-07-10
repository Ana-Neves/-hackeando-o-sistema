import { PrismaClient } from '@prisma/client';
import axios from 'axios';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

async function run() {
  const user = await prisma.user.findFirst();
  if (!user) {
    console.log("No users found.");
    return;
  }
  
  const mission = await prisma.mission.findFirst();
  if (!mission) {
    console.log("No missions found.");
    return;
  }

  // Create a JWT token for the user
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'supersecret_jwt_key', { expiresIn: '1h' });
  
  try {
    const startRes = await axios.post(`http://localhost:8000/api/v1/missions/${mission.id}/start`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Started mission:", startRes.status);
  } catch(e: any) {
    console.log("Start info:", e.response?.data?.error); // Might already be started
  }

  try {
    const res = await axios.get('http://localhost:8000/api/v1/missions/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(res.data, null, 2));
  } catch (error: any) {
    console.error("Error:", error.response ? error.response.data : error.message);
  }
}

run().finally(() => prisma.$disconnect());
