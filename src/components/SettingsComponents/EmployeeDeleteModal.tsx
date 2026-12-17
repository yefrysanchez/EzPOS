import { useState } from "react";
import { localFetch as fetch } from "../../db/localApi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Loading from "../Loading/Loading";
import { motion } from "framer-motion";
import { fade } from "../../animations/animations";
import { useDispatch } from "react-redux";
import { removeEmployees } from "../../store/authSlice";
import { EmployeeType } from "../../types/types";

type ModalType = {
  edit: boolean;
  delete: boolean;
};

type EmployeeDeleteModalType = {
  setEmployeeModal: (bool: ModalType) => void;
  employeeModal: ModalType;
  trigger: boolean;
  setTrigger: (bool: boolean) => void;
  em: EmployeeType | undefined;
};

const EmployeeDeleteModal: React.FC<EmployeeDeleteModalType> = ({
  setEmployeeModal,
  employeeModal,
  trigger,
  setTrigger,
  em,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const url = "";

  const closeModal = () => {
    setEmployeeModal({ ...employeeModal, delete: !employeeModal.delete });
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`${url}employees/${em?.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        throw new Error(`Error ${res.status}: Unable to create employees.`);
      }
      dispatch(removeEmployees(em?.id));
    } catch (e) {
      console.error(`${e}`);

      // setError((e as Error).message || "An unexpected error occurred.");
    } finally {
      setTrigger(!trigger);
      setIsLoading(false);
      closeModal()
    }
  };

  return (
    <motion.div
      variants={fade}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
    >
      <div className="my-auto flex w-full max-w-md flex-col items-center justify-center rounded-2xl bg-white p-6 text-center text-darkGray shadow-2xl">
        <div className="text-red-600 text-7xl">
          <IoIosCloseCircleOutline />
        </div>
        <div className="mb-4">
          <h3 className="text-3xl text-black mb-4">Are you Sure?</h3>
          <p>
            Do you really want to delete "
            <span className="capitalize">{em?.name}</span>"? This process cannot
            be undone.
          </p>
          <p></p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={closeModal}
            className="rounded-md min-w-[100px] px-6 py-2 bg-lightGray text-white active:bg-gray"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="rounded-md min-w-[100px] px-6 py-2 bg-red-600 text-white active:bg-red-700"
          >
            {isLoading ? <Loading /> : "Delete"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EmployeeDeleteModal;
