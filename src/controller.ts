import {data}   from "./adat"

export const run = (req: any, res: any) => {
    res.status(200).send("Hello szia")
}

export const getAllData = (req:any, res: any) => {
    res.status(201).send(data)
}

export const getDatafromId = (req: any, res: any) => {
    let id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send("Hibás a paraméter!!!")
        return
    }
    let resz = data.find((i:any) => i.id === id)
    if(!resz){
        res.status(404).send("Nem létezik ilyen adat!!!!")
        return
    }
    res.status(201).send(resz)
}

export const InsertData = (req:any, res:any) => {
   
    if(!req.body){
        res.status(400).send("Nem adott meg adatokat beszúrni")
        return
    }
    if(req.body.name === "" || req.body.price === 0 ){
        res.status(400).send("Nem adott meg elég paramétert a objektumban")
        return
    }
    let max = data[0].id;

    for(let i = 0; i < data.length; i++){
        if(data[i].id > max){
            max = data[i].id
        }
    }
    req.body.id = max + 1;
    data.push(req.body);
    res.status(201).send(data);
}

export const deleteData = (req: any, res: any) => {
    let id = parseInt(req.params.id);
    if(isNaN(id)){
        res.status(400).send("Hibás a paraméter!!!")
        return
    }
    let reszindex = data.findIndex((i:any) => i.id === id)
    if(reszindex === -1){
        res.status(404).send("Nem létezik törlendő adat!!!!")
        return
    }
    data.splice(reszindex, 1)
    res.status(201).send(data)
}

//megadunk neki egy adatot és az id alapján keres olyan elemet, aminek megegyezik az id-je és kicseréli az objektum törzsét, a beírtra, vagy ha nincs olyan id-vel objektum, akkor beszúrja
export const putData = (req:any, res: any) => {
    let id = parseInt(req.params.id)
    if(isNaN(id)){
        res.status(400).send("Hibás paraméter")
        return
    }
    const alkat_index = data.findIndex((i:any) => i.id === id);
    if(alkat_index === -1){
        InsertData(req, res)
        return
    }

    if(!req.body){
        res.status(400).send("Nincs elég paraméter")
        return
    }

    if(req.body.name === "" || req.body.price === 0){
        res.status(400).send("Nem lehet név és ár nélkül adatot beszúrni")
    }

    req.body.id = id
    data[alkat_index] = req.body
    res.status(201).send(data);
}


//megkeressük id alapján, az azonos indexű elemet és kicseréli azt propertyt, amit megadtunk neki a request törzsében
export const patchData = (req:any, res: any) => {
    let id = parseInt(req.params.id)
    if(isNaN(id)){
        res.status(400).send("Hibás paraméter")
        return
    }
    const alkat_index1 = data.findIndex((i:any) => i.id === id);
    if(alkat_index1 === -1){
        res.status(404).send("A beírt id nem létezik!!!!")
        return
    }

    if(!req.body){
        res.status(400).send("Nincs elég paraméter")
        return
    }
    Object.assign(data[alkat_index1], {
        name : req.body.name || data[alkat_index1].name,
        description :  req.body.description || data[alkat_index1].description,
        price :   req.body.price || data[alkat_index1].price,
        stock:   req.body.stock || data[alkat_index1].stock,
        pictururl: req.body.pictururl || data[alkat_index1].pictururl,
    })
}