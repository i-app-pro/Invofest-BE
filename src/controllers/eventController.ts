import { Request, Response } from "express";
import { event } from "./../types/event";

let events: event[] = [];



// 1. menampilkan data event
export const getEvent = (req:Request, res:Response) => {
    res.json(events);
};

// 2. menyimpan data event
export const createEvent = (req:Request, res:Response) => {
    const {name, date, location, description} = req.body;

    // jika nama atau name belum diisi
    if(!name || !date || !location) {
        res.status(500).json({message: "Nama, Date, dan Location event harus diisi"});
    }

    // jika validasi berhasil
    const newEvent: event = {
        id: Date.now(),
        name: name,
        date: date,
        location: location,
        description: description
    };
    // jika sudah disusun, simpan ke array atau database
    events.push(newEvent);

    // jika data berhasil disimpan
    res.status(200).json({ message: "Event berhasil disimpan", events: newEvent });
};

// 3. menampilkan data event berdasarkan id
export const showEvent = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const selectedEvent = events.find(item => item.id === id);

    if (!selectedEvent) {
        return res.status(404).json({
            message: "Event tidak ditemukan"
        });
    }

    res.status(200).json(selectedEvent);
};

// 4. mengubah data event berdasarkan id
export const updateEvent = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const { name, date, location, description } = req.body;

    const index = events.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Event tidak ditemukan"
        });
    }

    events[index] = {
        id: events[index]!.id,
        name,
        date,
        location,
        description
    };

    res.status(200).json({
        message: "Event berhasil diupdate",
        event: events[index]
    });
};

// 5. menghapus event berdasarkan id
export const deleteEvent = (req:Request, res:Response) => {
        const id = Number(req.params.id);

    const index = events.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Event tidak ditemukan"
        });
    }

    const deletedEvent = events[index];

    events.splice(index, 1);

    res.status(200).json({
        message: "Event berhasil dihapus",
        event: deletedEvent
    });
};