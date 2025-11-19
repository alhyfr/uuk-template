import React, { useState, useEffect } from 'react'
import Rinput from '../../components/Rinput'
import Rbutton from '../../components/Rbutton'

function Tambahsiswa({ onSubmit, onClose, initialData = null, mode = 'tambah' }) {
    const [formData, setFormData] = useState({
        nama: '',
        nis: '',
        kelas: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (initialData && mode === 'edit') {
            setFormData({
                nama: initialData.nama || '',
                nis: initialData.nis || '',
                kelas: initialData.kelas || ''
            })
        } else {
            setFormData({
                nama: '',
                nis: '',
                kelas: ''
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
        
        if (!formData.nama.trim()) {
            newErrors.nama = 'Nama harus diisi'
        }
        
        if (!formData.nis.trim()) {
            newErrors.nis = 'NIS harus diisi'
        }
        
        if (!formData.kelas.trim()) {
            newErrors.kelas = 'Kelas harus diisi'
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }
        
        setLoading(true)
        try {
            await onSubmit(formData)
            // Reset form after successful submit (only for add mode)
            if (mode === 'tambah') {
                setFormData({ nama: '', nis: '', kelas: '' })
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
        <form onSubmit={handleSubmit} className="space-y-4">
            <Rinput
                label="Nama"
                name="nama"
                type="text"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama siswa"
                error={errors.nama}
                required
            />
            
            <Rinput
                label="NIS"
                name="nis"
                type="text"
                value={formData.nis}
                onChange={handleChange}
                placeholder="Masukkan NIS"
                error={errors.nis}
                required
            />
            
            <Rinput
                label="Kelas"
                name="kelas"
                type="text"
                value={formData.kelas}
                onChange={handleChange}
                placeholder="Masukkan kelas"
                error={errors.kelas}
                required
            />
            
            <div className="flex justify-end space-x-3 pt-4">
                {onClose && (
                    <Rbutton
                        type="button"
                        variant="secondary"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Batal
                    </Rbutton>
                )}
                <Rbutton
                    type="submit"
                    variant="primary"
                    loading={loading}
                    disabled={loading}
                >
                    {mode === 'edit' ? 'Update' : 'Simpan'}
                </Rbutton>
            </div>
        </form>
    )
}

export default Tambahsiswa