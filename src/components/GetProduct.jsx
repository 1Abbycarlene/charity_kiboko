import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const GetProduct = () => {
    const[product,setProduct] = useState([])
    const[error,setError] = useState([])
    const[loading,setLoading] = useState([])
    const navigate = useNavigate () //navigate from one componet to another
    //path to the images
 const img_url = "https://charitykiboko.alwaysdata.net/static/images/"
  //  function to get alkl the products
  const getproducts = async () => {
    setLoading("please wait....");
    try {
      //connect to yopur backedb Api
      const response = await axios.get(
        "https://charitykiboko.alwaysdata.net/api/get_product_details",
      );
      console.log(response.data);
      //update the products hook with the data from the api response
      setProduct(response.data);
      //after getting the reposnse reset the loadding hook
      setLoading("");
    } catch (error) {
      setLoading("");
      setError("something went wrong");
    }
  };
  useEffect(() => {
    getproducts();
  }, []); //empty dependancy to ensure get products fuction runs once when the component mounts

  return (
    <div className="row">
      <h3 className="display-4 mt-3">Available Products</h3>
      {error}
      {loading}
      {product.map((product)=>(
        
          <div className="col-md-3 text-center mb-4 ">
        {/* card with dummy data */}
        <div className="card shadow">
            <img src={img_url + product.product_photo} alt="" className="product_img  mt-4" />
            <div className="card-body">
                <h5 className="mt-2">{product.product_name}</h5>
                <p className="tesxt-muted">{product.product_description}</p>
                <b className="text-warning">{product.product_cost} KES</b>
                <button className="btn btn-dark mt-2 w-100"
                onClick={()=>navigate('/MpesaPayment',{state:{product}})}>
            Purchase Now</button> 
            
                
            </div>
        </div>
      </div>
    ))}
    </div>
  );
    
}
export default GetProduct