import React, { useState, useEffect } from 'react'
import Rinput from '../../../components/Rinput'
import Rbutton from '../../../components/Rbutton'
import Rselect from '../../../components/Rselect'
import Api from '../../../lib/Api'
import Rdate from '../../../components/Rdate'
import dayjs from 'dayjs'




function TambahBarang({ onSubmit, onClose, initialData = null, mode = 'tambah' }) {
    const [formData, setFormData] = useState({
        kode_barang: '',
        nama_barang: '',
        satuan: '',
        deskripsi: '',
        stok: '',
        tgl_masuk: '',
        tgl_keluar: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [satuan, setSatuan] = useState([])
    const getSatuan = async () => {
        const response = await Api.get('/barang/satuan')
        setSatuan(response.data.data)
    }
    useEffect(() => {
        getSatuan()
    }, [])
    

    useEffect(() => {
        if (initialData && mode === 'edit') {
            const formatDate = (dateValue) => {
                if (!dateValue) return ''
                const date = dayjs(dateValue)
                if (!date.isValid()) return ''
                return date.format('YYYY-MM-DD')
            }
            
            setFormData({
                kode_barang: initialData.kode_barang || '',
                nama_barang: initialData.nama_barang || '',
                satuan: initialData.satuan_id || '',
                deskripsi: initialData.deskripsi || '',
                stok: initialData.stok || '',
                tgl_masuk: formatDate(initialData.tgl_masuk),
                tgl_keluar: formatDate(initialData.tgl_keluar)
            })
        } else {
            setFormData({
                kode_barang: '',
                nama_barang: '',
                satuan: '',
                deskripsi: '',
                stok: '',
                tgl_masuk: '',
                tgl_keluar: ''
            })
        }
        setErrors({})
    }, [initialData, mode])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' })
        }
    }

    const validateForm = () => {
        const newErrors = {}
        
        if (!formData.kode_barang.trim()) {
            newErrors.kode_barang = 'Kode barang harus diisi'
        }
        
        if (!formData.nama_barang.trim()) {
            newErrors.nama_barang = 'Nama barang harus diisi'
        }
        
        if (!formData.deskripsi.trim()) {
            newErrors.deskripsi = 'Deskripsi harus diisi'
        }
        
        const stokValue = formData.stok
        if (stokValue === '' || stokValue === null || stokValue === undefined || (typeof stokValue === 'string' && !stokValue.trim()) || (typeof stokValue === 'number' && isNaN(stokValue))) {
            newErrors.stok = 'Stok harus diisi'
        }
        
        const satuanValue = formData.satuan
        if (satuanValue === '' || satuanValue === null || satuanValue === undefined || (typeof satuanValue === 'string' && !satuanValue.trim())) {
            newErrors.satuan = 'Satuan harus diisi'
        }
        
        if (!formData.tgl_masuk.trim()) {
            newErrors.tgl_masuk = 'Tanggal masuk harus diisi'
        }
        if (!formData.tgl_keluar.trim()) {
            newErrors.tgl_keluar = 'Tanggal keluar harus diisi'
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validateForm()) {
            return
        }
        
        const formatDateForSubmit = (dateValue) => {
            if (!dateValue) return ''
            const date = dayjs(dateValue)
            if (!date.isValid()) return dateValue
            return date.format('YYYY-MM-DD')
        }
        
        const submitData = {
            ...formData,
            tgl_masuk: formatDateForSubmit(formData.tgl_masuk),
            tgl_keluar: formatDateForSubmit(formData.tgl_keluar)
        }
        
        setLoading(true)
        try {
            await onSubmit(submitData)
            // Reset form after successful submit (only for add mode)
            if (mode === 'tambah') {
                setFormData({ 
                    kode_barang: '', 
                    nama_barang: '', 
                    satuan_id: '',
                    deskripsi: '', 
                    stok: '',
                    tgl_masuk: '',
                    tgl_keluar: ''
                })
            }
            if (onClose) {
                onClose()
            }
        } catch (error) {
            console.error('Error submitting form:', error)
        } finally {
            setLoading(false)
        }
    }
  return (
    <>
    <form onSubmit={handleSubmit} className="space-y-4">
        <Rinput
            label="Kode Barang"
            name="kode_barang"
            type="text"
            value={formData.kode_barang}
            onChange={handleChange}
            error={errors.kode_barang}
        />
        <Rinput
            label="Nama Barang"
            name="nama_barang"
            type="text"
            value={formData.nama_barang}
            onChange={handleChange}
            error={errors.nama_barang}
        />
        <Rselect
            label="Satuan"
            name="satuan"
            options={satuan.map(item => ({ label: item.satuan, value: item.id }))}
            value={formData.satuan}
            onChange={handleChange}
            error={errors.satuan}
        />
        <Rinput
            label="Deskripsi"
            name="deskripsi"
            type="text"
            value={formData.deskripsi}
            onChange={handleChange}
            error={errors.deskripsi}
        />
        <Rinput
            label="Stok"
            name="stok"
            type="number"
            value={formData.stok}
            onChange={handleChange}
            error={errors.stok}
        />
        <Rdate
            label="Tanggal Masuk"
            name="tgl_masuk"
            value={formData.tgl_masuk}
            onChange={handleChange}
            error={errors.tgl_masuk}
        />
        <Rdate
            label="Tanggal Keluar"
            name="tgl_keluar"
            value={formData.tgl_keluar}
            onChange={handleChange}
            error={errors.tgl_keluar}
        />
        <div className="flex justify-end space-x-1 pt-4">
            <Rbutton type="button" variant="secondary" onClick={onClose} disabled={loading}>Batal</Rbutton>
            <Rbutton type="submit" variant="primary" loading={loading} disabled={loading}>{mode === 'edit' ? 'Update' : 'Simpan'}</Rbutton>
        </div>
    </form>
    </>
  )
}

export default TambahBarang