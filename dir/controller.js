import { data } from "./adat";
export const run = (req, res) => {
    res.status(200).send("Hello szia");
};
export const getAllData = (req, res) => {
    res.status(201).send(data);
};
export const getDatafromId = (req, res) => {
    let id = parseInt(req.params.id);
    if (isNaN(id)) {
        res.status(400).send("Hibás a paraméter!!!");
        return;
    }
    let resz = data.find((i) => i.id === id);
    if (!resz) {
        res.status(404).send("Nem létezik ilyen adat!!!!");
        return;
    }
    res.status(201).send(resz);
};
