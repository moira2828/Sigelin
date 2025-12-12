const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');






const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

const usuarioRoutes = require('./routes/usuarioRoutes');
app.use('/api/usuarios', usuarioRoutes);
const ubicacionRoutes = require('./routes/ubicacionRoutes');
app.use('/api/ubicaciones', ubicacionRoutes);

const equipoRoutes = require('./routes/equipoRoutes');
app.use('/api/equipos', equipoRoutes);
const ticketRoutes = require('./routes/ticketRoutes');
app.use('/api/tickets', ticketRoutes);










app.get('/', (req, res) => {
  res.send('SIGELIN backend funcionando');
});

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos exitosa');
  } catch (error) {
    console.error('❌ Error al conectar con la base de datos:', error);
  }
});






const Ubicacion = require('./models/Ubicacion');
const Equipo = require('./models/Equipo');
const Ticket = require('./models/Ticket');
const Repuesto = require('./models/Repuesto');
const Movimiento = require('./models/Movimiento');
const Compra = require('./models/Compra');
const CompraRepuesto = require('./models/CompraRepuesto');
const Auditoria = require('./models/Auditoria');








sequelize.sync({ alter: true }).then(() => {
  console.log('🧩 Modelos ubicacioneq sincronizados con la base de datos');
});

