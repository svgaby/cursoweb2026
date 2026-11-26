const recibirInscripcion = (req, res) => {
    const datos = req.body;
// console.log(req.body)
    console.log('\n========================================');
    console.log(' 📩 NUEVA INSCRIPCIÓN RECIBIDA EN CONSOLA');
    console.log('========================================');
    console.log('Nombre y Apellido :', datos.nombre);
    console.log('DNI               :', datos.dni);
    console.log('Fecha Nacimiento  :', datos.fechaNacimiento);
    console.log('Correo Electrónico:', datos.email);
    console.log('Teléfono          :', datos.telefono);
    console.log('Domicilio         :', datos.domicilio);
    console.log('Curso / Interés   :', datos.productoServicio);
    console.log('Comentarios       :', datos.comentarios || 'Sin comentarios');
    console.log('============================================');

    // Responder al frontend con un objeto JSON indicando éxito (Punto F)
    /* res.status(200).json({
        ok: true,
        mensaje: `¡Gracias ${datos.nombre}! Tu inscripción fue recibida correctamente.`
    }); */

   res.redirect("/confirmacion.html")
};

export { recibirInscripcion };