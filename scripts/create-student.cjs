const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

if (!process.env.MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// Uso: npm run create-student -- <email> "<nombre>" <contraseña>
// o con STUDENT_EMAIL, STUDENT_NAME y STUDENT_PASSWORD en el entorno.
const [email = process.env.STUDENT_EMAIL, name = process.env.STUDENT_NAME, password = process.env.STUDENT_PASSWORD] = process.argv.slice(2);
if (!email || !name || !password) {
  console.error('Faltan datos del alumno. Uso: npm run create-student -- <email> "<nombre>" <contraseña>');
  console.error('(o definí STUDENT_EMAIL, STUDENT_NAME y STUDENT_PASSWORD)');
  process.exit(1);
}

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
  },
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student',
  },
}, {
  timestamps: true,
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function createStudent() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Crear o actualizar el alumno
    await User.findOneAndUpdate(
      { email },
      {
        email,
        password: await bcrypt.hash(password, 10),
        name,
        role: 'student',
      },
      { upsert: true, new: true }
    );

    console.log(`Alumno ${email} creado/actualizado`);
    process.exit(0);
  } catch (error) {
    console.error('Error al crear el estudiante:', error);
    process.exit(1);
  }
}

createStudent(); 