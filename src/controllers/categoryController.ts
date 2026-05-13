import { Request, Response } from "express";
import { category } from "./../types/category";

let categories: category[] = [];

// 1. menampilkan data category
export const getCategories = (req:Request, res:Response) => {
    res.json(categories);
};

// 2. menyimpan data category
export const createCategories = (req:Request, res:Response) => {
    const {name} = req.body;
    
    // jika nama atau name belum diisi
    if(!name) {
        res.status(500).json({message: "Nama category harus diisi"});
    }
    
    // jika validasi berhasil
    const newCategory: category = {
        id: Date.now(),
        name: name,
    };
    // jika sudah disusun, simpan ke array atau database
    categories.push(newCategory);

    // jika data berhasil disimpan
    res.status(200).json({ message: "Category berhasil disimpan", categories: newCategory });
};

// 3. menampilkan data category berdasarkan id
export const showCategories = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const selectedCategory = categories.find(
        item => item.id === id
    );

    // jika tidak ditemukan
    if (!selectedCategory) {
        return res.status(404).json({
            message: "Category tidak ditemukan"
        });
    }

    // jika ditemukan
    res.status(200).json(selectedCategory);
};

// 4. mengubah data category berdasarkan id
export const updateCategories = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const { name } = req.body;

    const index = categories.findIndex(
        item => item.id === id
    );

    // jika data tidak ditemukan
    if (index === -1) {
        return res.status(404).json({
            message: "Category tidak ditemukan"
        });
    }

    // update data
    categories[index] = {
        id: categories[index]!.id,
        name
    };

    res.status(200).json({
        message: "Category berhasil diupdate",
        category: categories[index]
    });
};

// 5. menghapus category berdasarkan id
export const deleteCategories = (req:Request, res:Response) => {
    const id = Number(req.params.id);

    const index = categories.findIndex(
        item => item.id === id
    );

    // jika data tidak ditemukan
    if (index === -1) {
        return res.status(404).json({
            message: "Category tidak ditemukan"
        });
    }

    // simpan data yang dihapus
    const deletedCategory = categories[index];

    // hapus data
    categories.splice(index, 1);

    res.status(200).json({
        message: "Category berhasil dihapus",
        category: deletedCategory
    });
};