import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from './src/models/User.js';

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB conectado');

    const email = process.env.ADMIN_EMAIL || 'admin@edupath.org';
    const password = process.env.ADMIN_PASSWORD || 'AdminSecurePass123!';
    const fullName = process.env.ADMIN_FULL_NAME || 'EduPath Admin';

    const existing = await User.findOne({ email });
    if (existing) {
      console.log('⚠️  El usuario admin ya existe');
      console.log(`   Email: ${existing.email}`);
      console.log(`   Rol: ${existing.role}`);
      console.log(`   Estado: ${existing.status}`);
      process.exit(0);
    }

    const admin = await User.create({
      fullName,
      email,
      passwordHash: password,
      role: 'admin',
      status: 'active',
    });

    console.log('✅ Usuario admin creado exitosamente');
    console.log(`   Email: ${admin.email}`);
    console.log(`   Contraseña: ${password} (cámbiala en tu primer login)`);
    console.log(`   Rol: ${admin.role}`);
    console.log(`   Estado: ${admin.status}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al crear admin:', error);
    process.exit(1);
  }
};

seedAdmin();