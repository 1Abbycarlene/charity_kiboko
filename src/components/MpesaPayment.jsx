import axios from "axios"
import { useState } from "react"
import { useLocation } from "react-router-dom"

const MpesaPayment =() =>{
    //receive the product received from get product
    const {product} = useLocation().state || {}
    //hooks
    const[phone,setPhoneNumber] = useState("")
    const[message,setMessage] = useState("")
    //image url
    const img_url = "https://charitykiboko.alwaysdata.net/static/images/"
    //create afunction to handle the form
    const submit = async (e) =>{
        e.preventDefault()
        try{
        //create a form data effect
        const data = new FormData()
        data.append('phone',phone)//phone number is from our stae variable
        data.appemd('amount',product.product_cost)//cost of the product is coming from the received object
        //post data to the backed API
        const response = await axios.post('http://charitykiboko.alwaysdata.net/api/mpesa_payment',data)
        //update the message hook
        setMessage(response.data.message)
        }catch (error){
            setMessage("something went wrong please try again")

        }
    }
    return(
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow">
                <h1 className=" text-ceneter text-success"><i>Lipa na M-Pesa</i></h1>
                <img src={img_url + product.product_photo} alt="product" />
                <p><b>Product:</b>{product.product_name}</p>
                <p><b>Price:</b>Kes {product.product_cost}</p>
                <form onSubmit={submit}>
                    <input type="text"  placeholder="Enter Phone Number,254..." className="form-control" required
                    value={phone}
                    onChange={(e) =>setPhoneNumber(e.target.value)}
                    /><br />
                    {phone}
                
                <button type="submit" className=" btn btn-success text-light w-100">Pay Now</button>
                </form>
                <p className="text-center mt-2">{message}</p>
            </div>
        </div>
    )
}
export default MpesaPayment