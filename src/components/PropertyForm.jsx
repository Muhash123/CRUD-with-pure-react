import {useState} from 'react';

function PropertyForm({onAdd}){

    const[title,setTitle]=useState('');
    const [price,setPrice]=useState('');


    const handleSubmit=(e)=>{
        //refresh bolanda yoklanmaz yaly etyas
        e.preventDefault();

        //barlayas boshmy yada dal
        if (!title || !price) return;

        onAdd({
            title:title,
        price:Number(price)        } );

        //tazelenenden son doldyrylyan formy boshatmak

        setTitle('');
        setPrice('');
    };
    return (

        <section style={styles.formContainer}>
            <h3>Add New Listing</h3>
            <form onSubmit={handleSubmit} style={styles.form}> 

                
                <input placeholder='Property Title' 
                value={title} onChange={(e)=>setTitle(e.target.value)}
                style ={styles.input} />
                

                <input 
                type="number"
                placeholder='Price in USD'
                value={price} onChange={
                (e)=>setPrice(e.target.value)}
                 style={styles.input} />

                 <button type='submit' style={styles.button}>Add Property</button>


            </form>

        </section>

                );


}
const styles = {
  formContainer: { background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' },
  button: { padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }
};

export default PropertyForm;