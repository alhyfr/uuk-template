import React, { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import Api from "../../lib/Api" // Akan digunakan untuk fetch data dari API
import Rtable from "../../components/Rtable"
import Rbutton from "../../components/Rbutton"
import Tambahsiswa from "./Tambahsiswa"
import Rmodal from "../../components/Rmodal"
import Rkonfirm from "../../components/Rkonfirm"

function DataSiswa() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState('tambah') // 'tambah' or 'edit'
    const [editingData, setEditingData] = useState(null)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)
    const [deletingData, setDeletingData] = useState(null)
    
    const columns = [
        {
            key: 'id',
            header: 'ID',
            sortable: true
        },
        {
            key: 'nama',
            header: 'Nama',
            sortable: true
        },
        {
            key: 'nis',
            header: 'NIS',
            sortable: true
        },
        {
            key: 'kelas',
            header: 'Kelas',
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
            const response = await Api.get('/siswa')
            setData(response.data.data)
        } catch (error) {
            console.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }
    const postData = async (data) => {
        try {
            const response = await Api.post('/siswa', data)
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
            const response = await Api.put(`/siswa/${id}`, data)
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
            const response = await Api.delete(`/siswa/${id}`)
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

    const handleFormSubmit = async (formData) => {
        if (modalMode === 'edit' && editingData) {
            await updateData(editingData.id, formData)
        } else {
            await postData(formData)
        }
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

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Data Siswa</h1>
                <p className="text-gray-600 mt-1">Kelola data siswa dengan mudah</p>
            </div>
            <div className="flex justify-end mb-4">
                <Rbutton
                    variant="primary"
                    onClick={handleAdd}
                >
                    Tambah Data
                </Rbutton>
            </div>
            
            <Rtable
                columns={columns}
                data={data}
                loading={loading}
                emptyMessage="Data tidak ditemukan"
            />
            <Rmodal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                title={modalMode === 'edit' ? 'Edit Data Siswa' : 'Tambah Data Siswa'}
                content={
                    <Tambahsiswa 
                        onSubmit={handleFormSubmit} 
                        onClose={handleModalClose}
                        initialData={editingData}
                        mode={modalMode}
                    />
                }
            />
            <Rkonfirm
                isOpen={isConfirmOpen}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Konfirmasi Hapus"
                message={`Apakah Anda yakin ingin menghapus data siswa "${deletingData?.nama || ''}"? Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Hapus"
                cancelText="Batal"
                variant="danger"
            />
        </div>
    )
}

export default DataSiswa