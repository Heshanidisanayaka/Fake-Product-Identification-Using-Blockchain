import { useState } from "react";
import './app.css';

const AddProduct = ({account, central}) => {

    const [companyContractAddress, setCompanyContractAddress] = useState('');
    const [productId, setProductId] = useState('');
    const [manufactureId, setManufactureId] = useState('');
    const [productName, setProductName] = useState('');
    const [productBrand, setProductBrand] = useState('');

    const [loading, setLoading] = useState(false);

    const [updateStatus, setUpdateStatus] = useState(false);
    
    function showErrorMessage(error) {
        setLoading(false);
        alert(`An error occurred while connecting to MetaMask: ${error.message}`);
    }

    const handleInput1Change = (e) => {
        setCompanyContractAddress(e.target.value);
      };
    
      const handleInput2Change = (e) => {
        setProductId(e.target.value);
      };

      const handleInput3Change = (e) => {
        setManufactureId(e.target.value);
      };

      const handleInput4Change = (e) => {
        setProductName(e.target.value);
      };

      const handleInput5Change = (e) => {
        setProductBrand(e.target.value);
      };


    const addProducts = async () => {
        try{
            if (!account) {
                alert("Wallet not connected. Please connect your MetaMask.");
                return;
            }
            if (!companyContractAddress) {
                alert("Please enter the Company Contract Address.");
                return;
            }
            if (!productId) {
                alert("Please enter at least one Product ID.");
                return;
            }

            let list;
            try {
                list = JSON.parse("[" + productId + "]");
            } catch (e) {
                alert("Invalid Product ID format. Please enter numbers separated by commas.");
                return;
            }

            if (!central) {
                alert("Smart contract not loaded. Please ensure you are on a supported network (Check config.json).");
                return;
            }

            setUpdateStatus("Validate the transaction through your wallet");
            let transaction = await central.addproduct(account, companyContractAddress, list);
            setLoading(true);
            await transaction.wait();
            setUpdateStatus("Products Added Successfully!");
            setLoading(false);
            
        }catch(error){
            console.log(error);
            showErrorMessage(error);
        }
        
    }


    const connectWallet = async () => {
        try {
            if (!window.ethereum) {
                alert("MetaMask is not installed. Please install it to use this app.");
                return;
            }
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            // The account change listener in App.js will handle setting the state
        } catch (error) {
            console.error("Connection error:", error);
        }
    }


    return (
        <div className='AddProduct'>
            <h3 className='Component__title'>Add Products</h3>
            <div className='Component__form'>
                <div className='form__content'>
                    <label className='form__label'>Enter Company contract address</label>
                    <input type="text" className='form__input' value={companyContractAddress} onChange={handleInput1Change} />
                </div>
                <div className='form__content'>
                    <label className='form__label'>Enter Product id</label>
                    <input type="text"  className='form__input' value={productId} onChange={handleInput2Change} />
                </div>
                <div className='form__content'>
                    <label className='form__label'>Enter Manufacture id</label>
                    <input type="text"  className='form__input' value={manufactureId} onChange={handleInput3Change} />
                </div>
                <div className='form__content'>
                    <label className='form__label'>Enter Product Name</label>
                    <input type="text"  className='form__input' value={productName} onChange={handleInput4Change} />
                </div>
                <div className='form__content'>
                    <label className='form__label'>Enter Product Brand</label>
                    <input type="text"  className='form__input' value={productBrand} onChange={handleInput5Change} />
                </div>
                
                { account ? (
                    <>
                        <button className='button__toggle form__button' onClick={addProducts}>Add Product</button>
                        {loading  ? (
                            <div>Transaction in progress..... It can take a few minutes</div>
                        ) : ( 
                            <p>{updateStatus}</p>
                        )}
                    </>
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <h2>Connect to a crypto wallet first.......</h2>
                        <button className='button__toggle' onClick={connectWallet} style={{ padding: '10px 20px', fontSize: '1.2rem' }}>Connect Wallet</button>
                    </div>
                )
                
                }
            </div>
        </div>

    )
}

export default AddProduct;