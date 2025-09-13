const CryptoCard = ({image, name, price}) => {
  return (
    <div className="p-4 border bg-white rounded-3xl flex flex-col items-center gap-4 w-64">
        <div>
            <img src={image} alt={name} className="w-32 h-32" />
        </div>
        <div className="flex flex-col items-center">
            <h2 className="text-black text-md font-bold">{name}</h2>
            <h3 className="text-black text-md">${price.toLocaleString()}</h3>
        </div>
    </div>
  )
}

export default CryptoCard