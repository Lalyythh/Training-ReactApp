import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EditIcon from '@mui/icons-material/Edit';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import AddIcon from '@mui/icons-material/Add';
import { Link, useLocation } from 'react-router-dom';
const ProductDetailComp = () => {
    const [products, setProducts] = useState([])
    const location = useLocation()
    
    useEffect(() => {
        fetchData()
    }, [location])
    const fetchData = () => {
        axios.get("http://localhost:8888/product").then((res) => {
            console.log(res.data)
            setProducts(res.data)
        }).catch((error) => { })
    }

    const deleteProduct = (id)=>{
       if(window.confirm(`Are you sure to delete the product with id :${id}`)){
          axios.delete(`http://localhost:8888/product/${id}`).then(()=>{
            window.alert("Peoduct Deleted Successfully")
            fetchData()
        }).catch((error)=>{})
       }
    }


    return (
        <div>
            <h2>This is a Product Detail Component</h2>
            <Link to="/dashboard/addproduct" className='btn btn-primary mt-2 mb-1'><AddIcon/>Add</Link>
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>S.No</th><th>Name</th><th>Price</th><th>Company</th><th>Actions</th>
                    </tr>
                </thead>
                <tbody>


                    {
                        products.length > 0 && products.map((value, index) => (
                                    <tr key={index}>
                                        <td>{value.id}</td>
                                        <td>{value.pname}</td>
                                        <td>{value.pprice}</td>
                                        <td>{value.pcompany}</td>
                                        <td>
                                            <Link to={`/dashboard/updateproduct/${value.id}`} className='btn btn-success'><EditIcon></EditIcon></Link>{" "}
                                            <button type='button' onClick={()=>deleteProduct(value.id)} className='btn btn-danger'><DeliveryDiningIcon/></button>
                                        </td>
                                    </tr>
                                    

                        ))
                    }


                </tbody>
            </table>
        </div>
    )
}

export default ProductDetailComp
