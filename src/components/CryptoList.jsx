import CryptoCard from "./CryptoCard"

function CryptoList({coinsData}){
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {coinsData.map((coin, index)=>{
            return(
                <CryptoCard 
                    key={index}
                    image={coin.image}
                    name={coin.name}
                    price={coin.current_price}
                />
            )
        })}
    </div>
  )
}

export default CryptoList