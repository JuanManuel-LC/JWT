const express = require('express');
const morgan = require('morgan');
const app = express();
const port = 3000;

app.use(morgan('dev'));
app.use(express.json());

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto: ${port}`)
})


// Ruta de login basica sin JWT
// app.post("/login", (req, res) => {
//     const { username, password } = req.body;

//     if (username === "damin" && password === "1234") {
//         res.json({ message: "Login exitoso" });
//     } else {
//         res.status(401).json({ message: "Credenciales inv'alidas" });
//     }
// })


const jwt = require('jsonwebtoken');

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    console.log("Username: ", username);
    console.log("Password: ", password);


    if (username === "admin" && password === 1234) {
        const token = jwt.sign(
            { username: username },
            "mi_secreto",
            { expiresIn: "1h" }
        );

        return res.json({ token });
    }

    res.status(401).json({ message: "Credenciales inválidas" });
})



// Middleware para verificar ese token creado anteriormente
function verificarToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    console.log("Authorization Header: ", authHeader);

    if (!authHeader) {
        return res.status(401).json({ message: "El Token no fue suministrado" });
    }

    const token = authHeader.split(" ")[1];

    console.log("Token recibido: ", token);

    try {
        const decoded = jwt.verify(token, "mi_secreto");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ message: "Token inválido" });
    }

}

app.get("/profile", verificarToken, (req, res) => {
    res.json({
        message: "Perfil del usuario",
        user: req.user
    })
})