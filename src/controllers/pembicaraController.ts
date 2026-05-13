import { Request, Response } from "express";
import { pembicara } from "./../types/pembicara";

let speeker: pembicara[] = [];



// 1. menampilkan data pembicara
export const getSpeeker = (req:Request, res:Response) => {
    res.json(speeker);
};

// 2. menyimpan data pembicara
export const createSpeeker = (req:Request, res:Response) => {
    const {name, role, foto} = req.body;
    
    // jika nama atau name belum diisi
    if(!name || !role || !foto) {
        res.status(500).json({message: "Nama, Role, dan Foto pembicara harus diisi"});
    }

    // jika validasi berhasil
    const newPembicara: pembicara = {
        id: Date.now(),
        name: name,
        role: role,
        foto: foto
    };
    // jika sudah disusun, simpan ke array atau database
    speeker.push(newPembicara);

    // jika data berhasil disimpan
    res.status(200).json({ message: "Pembicara berhasil disimpan", pembicara: newPembicara });
};

// 3. menampilkan data pembicara berdasarkan id
export const showSpeeker = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const pembicara = speeker.find(item => item.id === id);

    if (!pembicara) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan"
        });
    }

    res.status(200).json(pembicara);
};

// 4. mengubah data pembicara berdasarkan id
export const updateSpeeker = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const { name, role, foto } = req.body;

    const index = speeker.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan"
        });
    }

    speeker[index] = {
        id: speeker[index]!.id,
        name,
        role,
        foto
    };

    res.status(200).json({
        message: "Data pembicara berhasil diupdate",
        pembicara: speeker[index]
    });
};

// 5. menghapus pembicara berdasarkan id
export const deleteSpeeker = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const index = speeker.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan"
        });
    }

    const deletedData = speeker[index];

    speeker.splice(index, 1);

    res.status(200).json({
        message: "Pembicara berhasil dihapus",
        pembicara: deletedData
    });
};