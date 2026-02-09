export default function StickerDisplay() {
  return (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
        backgroundColor: "#f0f0f0",
        width: '500px',
        height: "550px",
    }}>
    <img src="https://ak.imgag.com/imgag/product/expressions/3553381/img/master_380x304.jpg"
    style={{
        marginTop: '50px',
    }}></img>
    
    <div style={{
        fontSize: '24px',
        fontWeight: 'bold',
    }}>Valentine's day picture</div>

    <div style={{
        textAlign: 'center',
        marginRight: '30px',
        marginLeft: '30px',
    }}>This is a picture for Valentine's day showing two candies in love. One giving the sprinkle heart to another.  
    </div>
</div>
  );
}

