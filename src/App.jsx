import { useEffect, useState } from "react"
import CryptoList from "./components/CryptoList"
import axios from "axios"
import { RotatingLines } from "react-loader-spinner"

const App = () => {
  const [coinsData, setCoinsData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

const fetchData = async() => {
  const response = await axios.get(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=${page}&sparkline=false`);
    setCoinsData([...coinsData, ...response.data])
    setLoading(false)
  }

  const handleScroll = () => {
    if(window.innerHeight + document.documentElement.scrollTop + 1 >= document.documentElement.scrollHeight){
      setLoading(true)
      setPage((prev)=> prev+1)
    }
  }

  useEffect(()=>{
    fetchData();
  },[page])

  useEffect(()=>{
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll)
  },[])

  return(
    <div className="flex flex-col items-center m-4">
      <h1 className="text-4xl p-4 text-yellow-400">CRYPTO GALLERY</h1>
      <div className="mt-4">
        <CryptoList coinsData={coinsData} />
        {loading && (
          <div className="mt-4 flex justify-center items-center">
            <RotatingLines/>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

