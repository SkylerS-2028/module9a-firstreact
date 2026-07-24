function ContactCard() {
  const email = "sjohnson@gmail.com";
  const phone = "122-444-1111";
  const address = "1600 Pennsylvania Avenue NW, Washington, DC 20500"

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', backgroundColor: 'white', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'black'}}>Contact Information</h1>
        <p style={{ fontSize: '16px', color: '#555' }}>{`Email: ${email}`}</p>
        <p style={{ fontSize: '16px', color: '#555' }}>{`Phone Number: ${phone}`}</p>
        <p style={{ fontSize: '16px', color: '#555' }}>{`Address: ${address}`}</p>
    </div>
  );
}

export default ContactCard;