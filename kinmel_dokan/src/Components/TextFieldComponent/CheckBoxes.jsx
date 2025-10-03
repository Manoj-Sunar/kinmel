

const CheckBox = ({ label, name,selected,setSelected}) => {

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
    
        setSelected((prev) => {
          if (checked) {
            return [...prev, name];
          } else {
            return prev.filter((item) => item !== name);
          }
        });
      };


  return (
    <div className="flex items-center gap-x-2">
      <input
        type="checkbox"
        name={name}
        checked={selected.includes(name)}
        onChange={handleCheckboxChange}
        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
      />
      <label htmlFor={name} className=" text-shadow-xs text-[#1e1e1e]">{label}</label>
    </div>
  );
};

export default CheckBox;
