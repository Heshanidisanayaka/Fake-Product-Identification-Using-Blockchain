import {useState } from 'react'

const GetContract = ({ account, central }) => {
    const [contractAddress, setContractAddress] = useState('');
    const [walletAddress, setWalletAddress] = useState('');

    function showErrorMessage(error) {
        alert(`An error occurred while connecting to MetaMask: ${error.message}`);
    }

    const handleInput1Change = (e) => {
        setWalletAddress(e.target.value);
      };

    const connectWallet = async () => {
        try {
            if (!window.ethereum) {
                alert("MetaMask is not installed. Please install it to use this app.");
                return;
            }
            await window.ethereum.request({ method: 'eth_requestAccounts' });
        } catch (error) {
            console.error("Connection error:", error);
        }
    }

    const fetchContractAddress = async () => {
        try{
            if(!central){
                alert("Smart contract not loaded. Please check your network.");
                return;
            }
            if(walletAddress){
                const address = await central.getCompanySmartContractAddress(walletAddress);
                setContractAddress(address);
            }else{
                throw new Error('Enter wallet address');
            }
        }catch(error){
            console.log(error);
            showErrorMessage(error)
        }
    }

    return (
        <div className='GetContract'>
            <h3 className='Component__title'>Fetch Assosciated Contract Address</h3>
            <div className='Component__form'>
                <div className='form__content'>
                    <label  className='form__label'>Enter Company wallet address</label>
                    <input type="text" className='form__input' value={walletAddress} onChange={handleInput1Change} />
                </div>
                { account ? (
                    <>
                        <button className='button__toggle form__button' onClick={fetchContractAddress}>Fetch Address</button>
                        {contractAddress && <p>Result: {contractAddress}</p>}
                    </>
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <p>Connect to a crypto wallet to fetch associated addresses</p>
                        <button className='button__toggle' onClick={connectWallet} style={{ padding: '10px 20px', fontSize: '1.2rem' }}>Connect Wallet</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default GetContract;