import { useState } from 'react';
/**
 * Component representing a single property card.
 * @param {Object} property - The property data (id, title, price).
 * @param {Function} onDelete - Function to remove this item.
 * @param {Function} onUpdate - Function to save edited changes.
 */


function PropertyItem({property,onDelete ,onUpdate}){
    //ulanyjy goryarmy yada edit etyarmi 
    const [isEditing,setIsEditing]=useState(false);


    //temporary states stores edits before they are saved 

    const [tempTitle,setTempTitle]=useState(property.title);
    const [tempPrice,setTempPrice]=useState(property.price);

    const handleUpdate=()=>{
        onUpdate(property.id,{title:tempTitle,price:Number(tempPrice)});
        //editing ocuryas goni 
        setIsEditing(false);
    };
return (
    <div style={styles.card}>
      {/* CONDITIONAL RENDERING: Show inputs if editing, otherwise show text */}
      {isEditing ? (
        <div style={styles.editSection}>
          <input value={tempTitle} onChange={(e) => setTempTitle(e.target.value)} />
          <input type="number" value={tempPrice} onChange={(e) => setTempPrice(e.target.value)} />
          <button onClick={handleUpdate} style={styles.saveBtn}>Save</button>
        </div>
      ) : (
        <div>
          <h4 style={{ margin: '0 0 5px 0' }}>{property.title}</h4>
          <span style={{ color: '#28a745', fontWeight: 'bold' }}>${property.price}</span>
        </div>
      )}

      <div>
        {/* Toggle Button: Swaps the isEditing boolean value */}
        <button onClick={() => setIsEditing(!isEditing)} style={styles.editBtn}>
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
        {/* Delete Button: Uses the ID to tell App which item to remove */}
        <button onClick={() => onDelete(property.id)} style={styles.deleteBtn}>Delete</button>
      </div>
    </div>
  );
}
  
const styles = {
  card: { border: '1px solid #ddd', padding: '15px', borderRadius: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff' },
  saveBtn: { background: '#2ecc71', color: '#fff', border: 'none', padding: '5px', cursor: 'pointer' },
  editBtn: { background: '#3498db', color: '#fff', border: 'none', padding: '8px', marginRight: '5px', borderRadius: '5px' },
  deleteBtn: { background: '#e74c3c', color: '#fff', border: 'none', padding: '8px', borderRadius: '5px' }
};

export default PropertyItem;