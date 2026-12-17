import Stepper from "../../components/MultiFormSteps/Stepper";
import Step1 from "../../components/MultiFormSteps/Step1";
import Step2 from "../../components/MultiFormSteps/Step2";
import Step3 from "../../components/MultiFormSteps/Step3";
import { RootState } from "../../store/store";
import { useSelector } from "react-redux";


const NewUserPage = () => {
  const { step } = useSelector((state: RootState) => state.auth);
  const localStep: number = Number(localStorage.getItem("step")) || step
  const multiFormSteps = (step: number) => {
    switch (step) {
      case 1:
        return <Step1 />
      case 2:
        return <Step2 />
      case 3:
        return <Step3 />
      default:
        return null;
    }
  };

  return (
    <div
      className="bg-gradient-to-r
    from-pink
    via-blue
    to-purple background-animate w-full min-h-0 flex-1 overflow-y-auto flex flex-col items-center p-4 py-6 sm:p-8"
    >
      <div className="my-auto flex h-fit min-h-[480px] w-full max-w-xl shrink-0 flex-col items-center gap-4 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/10 sm:gap-6">
        <Stepper />
        {multiFormSteps(localStep)}
      </div>
    </div>
  );
};

export default NewUserPage;
