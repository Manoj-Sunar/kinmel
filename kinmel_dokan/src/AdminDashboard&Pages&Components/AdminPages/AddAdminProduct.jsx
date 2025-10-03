import React, { useContext, useState } from 'react';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CloseIcon from '@mui/icons-material/Close';
import { Context } from '../../StateManagement/ContextAPI';
import { useNavigate } from 'react-router-dom';
import CustomButton from '../../Components/Buttons/CustomButton';
import InputField from '../../Components/TextFieldComponent/InputField';
import TextAreaField from '../../Components/TextFieldComponent/TextAreaField';


const AddAdminProduct = () => {

    const Navigate = useNavigate();

    const [tempImageUrl, setTempImageUrl] = useState('');
    const [productDetail, setProductDetail] = useState({
        id: Date.now(),
        productTitle: '',
        productDescription: '',
        productCategory: '',
        productImage: [],
        productFeatures: '',
        productSpecification: '',
        stock: '',
        price: '',
        sizes: [],
        colors: [],
    });

    const [dynamicSize, setDynamicSize] = useState({
        size: "",
    });
    const [dynamicColors, setDynamicColors] = useState({
        color: "",
    });



    const [sizeArray, setSizeArray] = useState(["S", "M", "L"]);
    const [colorArray, setColorArray] = useState(['Red', 'green', 'blue']);



    const handleAddSizes = () => {

        const sizes = dynamicSize.size
            .split(',')
            .map(s => s.trim())
            .filter(s => s !== '');

        // Filter duplicates from existing array
        const uniqueNewSizes = sizes.filter(size => !sizeArray.includes(size));

        if (uniqueNewSizes.length > 0) {
            setSizeArray(prev => [...prev, ...uniqueNewSizes]);
        }

        // Clear input after adding
        setDynamicSize({ size: '' });
    };


    //handle add color
    const handleAddColor = () => {
        const colors = dynamicColors.color.split(',').map(c => c.trim()).filter(c => c !== "");

        const uniqueColors = colors.filter(color => !colorArray.includes(color));
        if (uniqueColors.length > 0) {
            setColorArray(prev => [...prev, ...uniqueColors]);
        }

        setDynamicColors({ color: '' });
    }



    const { productData, setProductData } = useContext(Context);







    //add Images
    const AddImage = () => {
        if (tempImageUrl.trim() !== '') {
            setProductDetail(prev => ({
                ...prev,
                productImage: [...prev.productImage, tempImageUrl] // add new image into array
            }));
            setTempImageUrl(''); // clear input after adding
        }
    };



    const deleteImage = (index) => {
        setProductDetail(prev => ({
            ...prev,
            productImage: prev.productImage.filter((_, i) => i !== index)
        }));
    };




    const AddProductFormSubmit = (e) => {
        e.preventDefault();


        //API Calls
        const existingProducts = Array.isArray(productData) ? productData : [];
        const updatedProductData = [...existingProducts, productDetail];

        localStorage.setItem('productData', JSON.stringify(updatedProductData));
        setProductData(updatedProductData);

        Navigate("/admin/products")

    }




    return (
        <div className='md:mt-[158px] mt-[150px] ml-auto py-10 md:px-15 px-2 flex flex-col gap-y-4'>
            <h1 className='text-xl text-[#1e1e1e] font-bold text-shadow-2xs'>Add Products</h1>
            <form onSubmit={AddProductFormSubmit} className='flex flex-col gap-y-10'>
                <div className='flex flex-col gap-y-5 font-medium text-gray-500'>
                    <div className='flex items-center gap-x-2'>
                        <Inventory2OutlinedIcon sx={{ color: '#F9C301' }} />
                        <div>
                            <h6 className='text-md font-semibold text-[#1e1e1e]'>Product Information</h6>
                            <span className='text-[#767676]'>Fill alll the information</span>
                        </div>
                    </div>

                    <div className='bg-white p-5 border border-gray-300 rounded-md'>
                        <div className='flex flex-col gap-y-2'>
                            <InputField type={'text'} label={'Product title'} name={'productTitle'} value={productDetail.productTitle} setState={setProductDetail} placeholder={'product title'} fontWeight={'font-medium'} labelColor={'text-gray-500'} />
                            <InputField type={'text'} label={'Product Description'} name={'productDescription'} value={productDetail.productDescription} setState={setProductDetail} placeholder={'product description'} fontWeight={'font-medium'} labelColor={'text-gray-500'} />
                            <InputField type={'text'} label={'Product Category'} name={'productCategory'} value={productDetail.productCategory} setState={setProductDetail} placeholder={'product category'} fontWeight={'font-medium'} labelColor={'text-gray-500'} />

                            {/* Image get and preview */}
                            <div className='px-1 flex flex-col gap-y-1'>
                                <label htmlFor="">Add Image</label>
                                <div className='flex '>
                                    <input
                                        type="text"
                                        className="border border-r-0 rounded-tr-0 ronded-br-0 p-2 rounded-tl-sm rounded-bl-sm text-[#1e1e1e] border-gray-400 outline-none md:w-[calc(100%-15%)]"
                                        placeholder="Image URL"
                                        value={tempImageUrl}
                                        onChange={(e) => setTempImageUrl(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="md:p-[10px] p-2 cursor-pointer rounded-tr-sm rounded-br-sm bg-[#f9c301] md:w-[15%]"
                                        onClick={AddImage}
                                    >
                                        Add Image
                                    </button>
                                </div>
                                <div className='flex items-center gap-x-2 mt-4 p-1'>

                                    {
                                        productDetail.productImage.length > 0 && (
                                            <div className="flex flex-wrap gap-4 mt-4">
                                                {productDetail.productImage.map((img, index) => (
                                                    <div
                                                        key={index}
                                                        className="relative group w-[250px] h-[250px] overflow-hidden border border-gray-100 rounded-md"
                                                    >
                                                        <img src={img} alt="product" className="w-full h-full  shadow-xs rounded-xs object-contain p-2" />
                                                        <div className='w-full h-full absolute top-0 left- opacity-0 group-hover:opacity-30 transition-all duration-300 z-20 bg-gray-900 '></div>
                                                        <button
                                                            type="button"
                                                            className="absolute top-0 right-0 bg-red-100 text-red-400 p-1 px-2 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity z-50"
                                                            onClick={() => deleteImage(index)}
                                                        >
                                                            <CloseIcon sx={{ fontSize: '20px' }} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )
                                    }
                                </div>
                            </div>

                        </div>
                    </div>

                </div>


                <div className='flex flex-col gap-y-5 font-medium text-gray-500'>
                    <div className='flex items-center gap-x-2'>
                        <Inventory2OutlinedIcon sx={{ color: '#F9C301' }} />
                        <div>
                            <h6 className='text-md font-semibold text-[#1e1e1e]'>General Information</h6>
                            <span className='text-[#767676]'>Fill alll the information</span>
                        </div>
                    </div>

                    <div className='bg-white p-5 border border-gray-300 rounded-md'>
                        <div className='flex flex-col gap-y-2'>
                            <InputField type={'text'} label={'Product Features'} name={'productFeatures'} value={productDetail.productFeatures} setState={setProductDetail} placeholder={'product features'} fontWeight={'font-medium'} labelColor={'text-gray-500'} />
                            <TextAreaField label={'Product Specification'} name={'productSpecification'} value={productDetail.productSpecification} setState={setProductDetail} placeholder={'product specification'} labelColor={'text-gray-500'} rowValue={3} />
                            <div className='flex flex-col md:flex-row items-center w-full  gap-x-4'>
                                <InputField type={'number'} label={'Stock'} name={'stock'} value={productDetail.stock} setState={setProductDetail} placeholder={'Stock'} labelColor={'text-gray-500'} divWidth={'w-full'} />
                                <InputField type={'number'} label={'Price'} name={'price'} value={productDetail.price} setState={setProductDetail} placeholder={'price'} labelColor={'text-gray-500'} divWidth={'w-full'} />
                            </div>


                            {/* for Sizes */}
                            <div className='flex flex-col gap-y-2 w-full'>
                                <label htmlFor="">Sizes</label>
                                <div className='flex w-full flex-col md:flex-row md:items-center justify-start items-end'>
                                    <InputField type={'text'} divWidth={'md:w-[50%] w-full '} placeholder={'sizes must be seperated by comas like S, M, L etc.'} name={'size'} value={dynamicSize.size} setState={setDynamicSize} />
                                    <div onClick={handleAddSizes}>
                                        <CustomButton type={'button'} text={'Add Size'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'} />
                                    </div>
                                </div>
                                <div className='flex items-center gap-x-4'>
                                    {sizeArray.map((size, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                setProductDetail(prev => {
                                                    const alreadySelected = prev.sizes.includes(size);
                                                    const updatedSizes = alreadySelected
                                                        ? prev.sizes.filter(s => s !== size)
                                                        : [...prev.sizes, size];
                                                    return { ...prev, sizes: updatedSizes };
                                                });
                                            }}
                                            className={`cursor-pointer   px-5 flex items-center text-sm shadow-xs text-shadow-2xs text-[#f9c301]  justify-center w-[30px] h-[30px]  rounded-md 
                                          ${productDetail.sizes.includes(size) ? ' border-3 border-[#f9c301] ' : 'border border-gray-300'}
                                             **: transition-all`}
                                        >
                                            {size}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className='flex flex-col gap-y-2'>
                                <label htmlFor="">Colors</label>
                                <div className='flex w-full flex-col md:flex-row md:items-center justify-start items-end'>
                                    <InputField type={'text'} divWidth={'md:w-[50%] w-full '} placeholder={'colors must be seperated by comas like red, blue, green etc.'} name={'color'} value={dynamicColors.color} setState={setDynamicColors} />
                                    <div onClick={handleAddColor}>
                                        <CustomButton type={'button'} text={'Add Color'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'} />
                                    </div>
                                </div>
                                <div className='flex gap-x-4'>
                                    {colorArray.map((color, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                setProductDetail(prev => {
                                                    const alreadySelected = prev.colors.includes(color);
                                                    const updatedColors = alreadySelected
                                                        ? prev.colors.filter(c => c !== color)
                                                        : [...prev.colors, color];
                                                    return { ...prev, colors: updatedColors };
                                                });
                                            }}
                                            className={`w-[30px] h-[30px] rounded-full cursor-pointer
                                        ${productDetail.colors.includes(color) ? 'border-3  border-[#f9c301]' : ''}
                                            transition-all`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>



                        </div>
                    </div>

                </div>

                <div className='flex gap-x-2'>
                    <CustomButton type={'button'} text={'Save as Draft'} bgColor={'bg-transparent'} textColor={'text-gray-400'} width={'w-[50%]'} borderColor={'border-gray-300'} borderRadius={'rounded-sm'} fontWeight={'font-medium'} />
                    <CustomButton type={'submit'} text={'Save as Draft'} textColor={'text-gray-700'} width={'w-[50%]'} borderRadius={'rounded-sm'} fontWeight={'font-medium'} />
                </div>
            </form>
        </div>
    )
}

export default AddAdminProduct