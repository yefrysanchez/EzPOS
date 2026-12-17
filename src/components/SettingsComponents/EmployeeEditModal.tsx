import React, { ChangeEvent, useState } from 'react'
import { localFetch as fetch } from "../../db/localApi";
import Loading from '../Loading/Loading';
import { fade } from '../../animations/animations';
import { motion } from 'framer-motion';
import { EmployeeType } from '../../types/types';

type ModalType = {
    edit: boolean;
    delete: boolean;
};

type EmployeeDeleteModalType = {
    setEmployeeModal: (bool: ModalType) => void,
    employeeModal: ModalType
    em: EmployeeType | undefined
    trigger: boolean
    setTrigger: (bool: boolean) => void
}

const EmployeeEditModal: React.FC<EmployeeDeleteModalType> = ({ employeeModal, setEmployeeModal, em, trigger, setTrigger }) => {



    const [isLoading, setIsLoading] = useState(false)
    const [firstName, setFirstName] = useState(em?.name.split(" ")[0])
    const [lastName, setLastName] = useState(em?.name.split(" ").slice(1).join(" "))
    const [PIN, setPIN] = useState(em?.pin)
    const [isAdmin, setIsAdmin] = useState(em?.isAdmin)
    const [error, setError] = useState<string | null>(null)

    const url = ""


    const closeModal = () => {
        setEmployeeModal({ ...employeeModal, edit: !employeeModal.edit });
    };

    const handlePIN = (e: ChangeEvent<HTMLInputElement>) => {
        setError(null);
        const pinVal = e.target.value;
        if (/^\d{0,4}$/.test(pinVal)) setPIN(pinVal);
    }

    const handleEdit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        if (PIN?.length !== 4) {
            setError("PIN must contain 4 digits.");
            return;
        }
        setIsLoading(true)
        try {
            const res = await fetch(`${url}employees`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    pin: PIN,
                    firstName,
                    lastName,
                    isAdmin,
                    id: em?.id
                })
            })
            if (!res.ok) {
                const details = await res.json();
                throw new Error(details.message || "Unable to edit employee.")
            }
            setTrigger(!trigger)
            closeModal()
        } catch (error) {
            console.error("Failed to fetch employees:", error);
            setError(error instanceof Error ? error.message : "Unable to edit employee.");
        } finally {
            setIsLoading(false)
        }

    }

    return (
        <motion.div variants={fade} initial="initial" animate="enter" exit="exit" className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
            <form onSubmit={handleEdit} className='my-auto flex w-full max-w-md flex-col gap-3 rounded-2xl bg-white p-6 text-center text-black shadow-2xl'>
                <h3 className='text-black font-bold text-2xl'>Edit Employee</h3>
                <input onChange={(e) => setFirstName(e.target.value)} value={firstName} name='First name' placeholder='First Name' aria-label='First name' className='form-input' required type="text" />
                <input onChange={(e) => setLastName(e.target.value)} value={lastName} name='Last name' placeholder='Last Name' aria-label='Last name' className='form-input' required type="text" />
                <input onChange={handlePIN} value={PIN} name='PIN' placeholder='PIN' aria-label='Employee PIN' className='form-input' required type="text" inputMode="numeric" maxLength={4} />
                {error && <p role="alert" className='text-red-600'>{error}</p>}
                <label className='flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl bg-lightGray/10 px-4 text-sm'>
                    <span>Administrator access</span>
                    <input onChange={(e) => setIsAdmin(e.target.checked)} type="checkbox" checked={isAdmin} className="h-5 w-5 accent-violet-700" />
                </label>
                <div className="flex mx-auto gap-2">
                    <button name='close' type='button' onClick={closeModal} className="rounded-md min-w-[100px] px-6 py-2 bg-lightGray text-white active:bg-gray">Cancel</button>
                    <button name='submit' type='submit' disabled={isLoading} className="rounded-md min-w-[100px] px-6 py-2 bg-violet-600 text-white active:bg-green-700 disabled:opacity-50">{isLoading ? <Loading /> : "Edit"}</button>
                </div>
            </form>
        </motion.div>
    )
}

export default EmployeeEditModal