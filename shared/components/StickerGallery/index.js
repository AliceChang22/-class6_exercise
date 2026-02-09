export default function Gallery() {
    return (
        <div style={{
            backgroundColor: "gray",
            width: 600,
            height: 500,
            padding: 40,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap:40

        }}>
            
            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                color: "black"
            }}>
                <img src="https://placecats.com/200/180"></img>
                <p>title</p>
                
            </div>

            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                color: "black"
            }}>
                <img src="https://placecats.com/200/180"></img>
                <p>title</p>
            </div>

            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                color: "black"
            }}>
                <img src="https://placecats.com/200/180"></img>
                <p>title</p>
            </div>

            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                color: "black"
            }}>
                <img src="https://placecats.com/200/180"></img>
                <p>title</p>
            </div>
            
        </div>


    )
}