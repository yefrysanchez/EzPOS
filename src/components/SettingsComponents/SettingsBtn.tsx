

type SettingsBtnType = {
  settingTab: string,
  activeTab: string,
  icon: React.ComponentType; // Use React.ComponentType to type the icon prop
  setActiveTab: (tab: string) => void
}

const SettingsBtn: React.FC<SettingsBtnType> = ({ icon: Icon, settingTab, activeTab, setActiveTab }) => {
  return (
    <button
      onClick={() => setActiveTab(settingTab)}
      className={`${activeTab === settingTab
          ? "bg-purple text-black shadow-lg shadow-purple/10"
          : "bg-darkGray text-white hover:bg-white/20"
        } flex h-24 w-32 flex-shrink-0 flex-col justify-between rounded-2xl p-4 transition duration-200 active:scale-95 sm:h-28 sm:w-36`}
      aria-pressed={activeTab === settingTab}
    >
      <div className="text-3xl">
        <Icon />
      </div>
      <div className="flex flex-col text-start">
        <span className="text-base font-bold">{settingTab}</span>
      </div>
    </button>
  );
};

export default SettingsBtn;
