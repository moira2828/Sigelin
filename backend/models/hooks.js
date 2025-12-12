const bcrypt = require('bcrypt');

module.exports = {
  beforeCreate: async (usuario) => {
    if (usuario.contraseña) {
      const salt = await bcrypt.genSalt(10);
      usuario.contraseña = await bcrypt.hash(usuario.contraseña, salt);
    }
  },
};
