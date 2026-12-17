import { FaRegEdit } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { EmployeeType } from "../../types/types";

type ModalType = {
  edit: boolean;
  delete: boolean;
};

type EmployeeEditDeleteType = {
  empl: EmployeeType
  setEmployeeModal: (bool: ModalType) => void;
  employeeModal: ModalType;
  setEm: (em: EmployeeType) => void
};

const EmployeeEditDelete: React.FC<EmployeeEditDeleteType> = ({
  empl,
  setEmployeeModal,
  employeeModal,
  setEm
}) => {
  const toggleEditModal = () => {
    setEm(empl)
    setEmployeeModal({ ...employeeModal, edit: !employeeModal.edit });
  };

  const toggleDeleteModal = () => {
    setEm(empl)
    setEmployeeModal({ ...employeeModal, delete: !employeeModal.delete });
  };

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-darkGray/40 p-3 font-bold text-white">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple text-xl font-bold capitalize tracking-tighter text-black">
        <span>{empl.name[0]}</span>
      </div>
      <div className="min-w-0 flex-1">
        <span className="block break-words capitalize">{empl.name}</span>
        <span className="text-xs font-normal text-lightGray">{empl.isAdmin ? "Admin" : "Employee"}</span>
      </div>
      <div className="ml-auto flex shrink-0 gap-1 text-lg">
        <button
          onClick={toggleEditModal}
          aria-label={`Edit ${empl.name}`}
          className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-white/10"
        >
          <FaRegEdit />
        </button>
        <button
          onClick={toggleDeleteModal}
          aria-label={`Delete ${empl.name}`}
          className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-red-400/10 hover:text-red-400"
        >
          <FaTrashCan />
        </button>
      </div>
    </div>
  );
};

export default EmployeeEditDelete;
