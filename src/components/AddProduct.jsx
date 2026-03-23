import axios from "axios"
import { useState } from "react"

const AddProduct = () =>{
    const[productname,setProductname] = useState("") // product name hook
    const[productdescription,setProductdescription] = useState("") //productdescription hook
    const[productcost,setProcuctcost] = useState("") //productcost hook
    const[procuctphoto,setProductphoto] = useState("")//productphoto hook
    const[loading,setLoading] = useState("")// loading hook
    const[error,setError] = useState("")//error hook
    const[succes,setSuccess] = useState("")//success hook
    const submit = async (e)=>{
        e.preventDefault()
        setLoading("Please Wait")
        try{
            const data = new FormData()
            data.append('product_name',productname)
            data.append('product_description',productdescription)
            data.append('product_cost',productcost)
            data.append('product_photo',procuctphoto)
            const response = await axios.post("http://charitykiboko.alwaysdata.net/api/add_product",data)
           setLoading("")
           setSuccess(response.data.message)
           setProductname("")
           setProductdescription("")
           setProcuctcost("")
            setProductphoto("")
            
        }catch(error){
            setLoading("")
            setError("product not added")
        }
    }
    return(
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow">
                {loading}
                {succes}
                {error}
                <h2>Upload Product</h2>
                <form onSubmit={submit}>
                    <input type="text" placeholder="Enter Product Name" className="form-control" required 
                    value={productname}
                    onChange={(e) =>setProductname(e.target.value)}
                    /><br />
                    {productname}
                    <textarea className="form-control" placeholder="Describe your Product" required 
                    value={productdescription}
                    onChange={(e) =>setProductdescription(e.target.value)}
                    ></textarea><br />
                    {productdescription}
                    <input type="number" placeholder="Enter Product Cost" className="form-control" required
                    value={productcost}
                    onChange={(e) =>setProcuctcost(e.target.value)}
                    /><br />
                    {productcost}
                   
                    <b>Browse/Upload Product Image</b>
                    <input type="file" className="form-control" required
                    accept="image/*"
                    onChange={(e) =>setProductphoto(e.target.files[0])}
                    /><br /><br />
                    <button type="submit" className="btn btn-primary text-light">Upload Product</button><br /><br />
                </form>
            </div>
        </div>
        
    )
}
export default AddProduct 