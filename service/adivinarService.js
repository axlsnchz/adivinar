import {Router} from "express";


const AdivinarRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

AdivinarRouter.post("/crear", (req, res) =>{

    const {jugador} = req.body;

    if (jugador === undefined || jugador === null || jugador === "" || jugador.trim() === ""){
        return res.status(400).json({message: "Eñ jugador es obligatorio"})

    }

    const partida = {

        id: partidas.length+1,
        jugador: jugador,
        numeroSecreto: Math.floor(Math.random() * 10) + 1,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false

    }

    partidas.push(partida);
    res.status(201).json(partida);

})

AdivinarRouter.get("/ver-partidas", (req, res)=>{


    res.status(200).json(partidas);

})

AdivinarRouter.patch("/jugar/:id", (req, res)=>{

    const id = req.params.id;

    const partida = partidas.find(p => p.id === id === parseInt(id))

     if (!partida) {
        return res.status(404).json({ message: "Partida no encontrada" });
    }

    if(partida.estado === "FINALIZADA"){

        console.log("No se puede jugar una partida finalizada");
        res.status(400).json({ message: "No se puede jugar una partida finalizada" });    }

    const {numero} = req.body;
    let mensaje = "";


    if(numero < partida.numeroSecreto){

        partida.intentos++;
        mensaje = "El número secreto es mayor" + partida.intentos

    }else if(numero > partida.numeroSecreto){
        
        partida.intentos++;
        mensaje = "El número secreto es menor"
        console.log("Numero de intentos: "+ partida.intentos)
         
    }else if(numero === partida.numeroSecreto){
        
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        mensaje = "Has adivinado el número secreto :O"

    }else{
        res.status(400).json({ message: "No se puede jugar una partida finalizada" });
    }

    res.status(200).json(partida, mensaje)



})


export default AdivinarRouter;  