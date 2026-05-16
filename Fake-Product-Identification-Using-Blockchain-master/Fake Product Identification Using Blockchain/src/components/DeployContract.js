import React, {useState } from 'react'

const DeployContract = ({account, central}) => {

    const [contractAddress, setContractAddress] = useState(null);
    const [loading, setLoading] = useState(false);

    const [updateStatus, setUpdateStatus] = useState(false);

    function showErrorMessage(error) {
        setLoading(false);
        alert(`An error occurred while connecting to MetaMask: ${error.message}`);
    }


    const fetchContractAddress = async () => {
        try{
            if(account){
                const address = await central.getCompanySmartContractAddress(account);
                setContractAddress(address);
            }else{
                throw Error('Please check that you are connected to a wallet');
            }
        }catch(error){
            showErrorMessage(error);
        }
    }


    const createContract = async() =>{
        try{
            if(!account){
                alert("Please connect your MetaMask wallet first.");
                return;
            }
            if(!central){
                alert("Central Smart Contract not found on this network. Please check your network or config.json.");
                return;
            }

            setUpdateStatus("Validate the transaction through your wallet");
            let transaction = await central.createSmartContract();
            setLoading(true);
            await transaction.wait();
            await fetchContractAddress();
            setUpdateStatus("Contract created Successfully! \n Address: ");
            setLoading(false);
        }catch(error){
            setLoading(false);
            showErrorMessage(error);
        }
        
    }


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


    return (
        <div className='DeployContract'>
            <h3 className='Component__title'>Create My Contract</h3>
            { account ? (
                <>
                    <button className='button__toggle form__button' onClick={createContract}>Create Contract</button>
                    {loading  ? (
                        <div>Transaction in progress... It can take a few minutes </div>
                        ) : ( 
                        <p>{updateStatus}{contractAddress}</p>
                    )}
                </>
            ) : (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p>Connect to a crypto wallet to create your contract</p>
                    <button className='button__toggle' onClick={connectWallet} style={{ padding: '10px 20px', fontSize: '1.2rem' }}>Connect Wallet</button>
                </div>
            )}
        </div>
    )
}

export default DeployContract;