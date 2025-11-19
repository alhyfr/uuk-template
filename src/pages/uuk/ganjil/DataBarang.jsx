import React, { useState, useEffect } from 'react'
import Api from "../../../lib/Api" // Akan digunakan untuk fetch data dari API
import Rtable from "../../../components/Rtable"
import Rbutton from "../../../components/Rbutton"
import TambahBarang from "./TambahBarang"
import Rmodal from "../../../components/Rmodal"
import Rkonfirm from "../../../components/Rkonfirm"

function DataBarang() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState('tambah') // 'tambah' or 'edit'
    const [editingData, setEditingData] = useState(null)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)
    const [deletingData, setDeletingData] = useState(null)
    const columns = [
        {
            key: 'kode_barang',
            header: 'Kode Barang',
            sortable: true
        },
        {
            key: 'nama_barang',
            header: 'Nama Barang',
            sortable: true
        },
        {
            key: 'deskripsi',
            header: 'Deskripsi',
            sortable: true
        },
        {
            key: 'satuan',
            header: 'Satuan',
            sortable: true
        },
        {
            key: 'stok',
            header: 'Stok',
            sortable: true
        },
        {
            key: 'actions',
            header: 'Aksi',
            sortable: false,
            render: (value, row) => (
                <div className="flex space-x-2">
                    <button 
                        className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                        onClick={(e) => {
                            e.stopPropagation()
                            handleEdit(row)
                        }}
                    >
                        Edit
                    </button>
                    <button 
                        className="text-red-600 hover:text-red-800 text-xs font-medium"
                        onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteClick(row)
                        }}
                    >
                        Hapus
                    </button>
                </div>
            )
        }
    ]
    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        setLoading(true)
        try {
            const response = await Api.get('/barang')
            setData(response.data.data)
        } catch (error) {
            console.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }
    const postData = async (data) => {
        try {
            const response = await Api.post('/barang', data)
            await fetchData()
            setIsModalOpen(false)
            return response.data
        } catch (error) {
            console.error('Error posting data:', error)
            throw error
        }
    }
    const updateData = async (id, data) => {
        try {
            const response = await Api.put(`/barang/${id}`, data)
            await fetchData()
            setIsModalOpen(false)
            return response.data
        } catch (error) {
            console.error('Error updating data:', error)
            throw error
        }
    }
    const deleteData = async (id) => {
        try {
            const response = await Api.delete(`/barang/${id}`)
            await fetchData()
            return response.data
        } catch (error) {
            console.error('Error deleting data:', error)
            throw error
        }
    }
    const handleEdit = (row) => {
        setEditingData(row)
        setModalMode('edit')
        setIsModalOpen(true)
    }
    const handleDeleteClick = (row) => {
        setDeletingData(row)
        setIsConfirmOpen(true)
    }
    const handleConfirmDelete = async () => {
        if (deletingData) {
            try {
                await deleteData(deletingData.id)
                setIsConfirmOpen(false)
                setDeletingData(null)
            } catch (error) {
                console.error('Error deleting:', error)
                // Keep modal open on error so user can retry
            }
        }
    }
    const handleCancelDelete = () => {
        setIsConfirmOpen(false)
        setDeletingData(null)
    }
    const handleFormSubmit = async (formData) => {
        if (modalMode === 'edit' && editingData) {
            await updateData(editingData.id, formData)
        } else {
            await postData(formData)
        }
    }
    const handleAdd = () => {
        setEditingData(null)
        setModalMode('tambah')
        setIsModalOpen(true)
    }
    const handleModalClose = () => {
        setIsModalOpen(false)
        setEditingData(null)
        setModalMode('tambah')
    }
  return (
   <>
   <div className="p-6">
    <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Data Barang</h1>
        <p className="text-gray-600 mt-1">Kelola data barang dengan mudah</p>
    </div>
    <div className="flex justify-end mb-4">
        <Rbutton variant="primary" onClick={handleAdd}>Tambah Data</Rbutton>
    </div>
   </div>
   <Rtable columns={columns} data={data} loading={loading} emptyMessage="Data tidak ditemukan" />
   <Rmodal isOpen={isModalOpen} onClose={handleModalClose} title={modalMode === 'edit' ? 'Edit Data Barang' : 'Tambah Data Barang'} content={<TambahBarang onSubmit={handleFormSubmit} onClose={handleModalClose} initialData={editingData} mode={modalMode} />} />
   <Rkonfirm isOpen={isConfirmOpen} onClose={handleCancelDelete} onConfirm={handleConfirmDelete} title="Konfirmasi Hapus" message={`Apakah Anda yakin ingin menghapus data barang "${deletingData?.nama_barang || ''}"? Tindakan ini tidak dapat dibatalkan.`} confirmText="Hapus" cancelText="Batal" variant="danger" />
   </>
  )
}

export default DataBarang