import React, { useContext } from 'react';
import { Context } from '../../StateManagement/ContextAPI';

const Sizes = ({ sizes, productId }) => {
  const { selectSizes, setSelectedSizes } = useContext(Context);

  const handleSelectSize = () => {
    setSelectedSizes(prev => {
      const prevSizes = prev[productId] || [];

      const newSizes = prevSizes.includes(sizes)
        ? prevSizes.filter(s => s !== sizes)
        : [...prevSizes, sizes];

      return {
        ...prev,
        [productId]: newSizes,
      };
    });
  };

  const isSelected = selectSizes[productId]?.includes(sizes);

  

  return (
    <div
      onClick={handleSelectSize}
      className={`w-[30px] h-[30px] flex items-center  justify-center rounded-sm shadow-xs cursor-pointer text-[14px] font-medium
        ${isSelected ? 'bg-[#F9C301] text-[#1e1e1e] border-[1.6px] shadow-md border-gray-400' : 'bg-gray-100 text-black'}`}
    >
      {sizes}
    </div>
  );
};

export default Sizes;
