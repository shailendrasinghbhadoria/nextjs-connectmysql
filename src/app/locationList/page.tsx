'use client'

import React,{useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

interface locationProps{
    ID?: number;
    location_name:string;
    location_code:string;
}



const Page = () => {

    const [data, setData] = useState<locationProps[]>([])
    const [addFlag, setAddFlag] = useState(false)
    const [editFlag, setEditFlag] = useState(false)
    const [editableItem, setEditableItem] = useState<locationProps>()

    const [locationData, setLocationData] = useState<locationProps>({
        location_name:"",
        location_code:""
    })

    const fetchData = async()=>{

        const res = await fetch('http://localhost:3000/api/locations')

        setData(await res.json())
    }

    const addLocation = async()=>{

        const res = await fetch('http://localhost:3000/api/locations', {
            method: "POST",
            headers:{
                "Content-Type": "application/json",

            },
            body: JSON.stringify(locationData)
        })

        if(!res.ok){
            throw new Error(`HTTP error! status: ${res.status}`)
        }

        console.log(await res.json())

        setLocationData({
            location_name:"",
            location_code:"",
        })

    fetchData()

    }

    const handleDelete = async(id: number | undefined)=>{

            const res = await fetch(`http://localhost:3000/api/locations/${id}`,{

                method: 'DELETE'

            })

            if(!res.ok){
                throw new Error(`HTTP error! status:${res.status}`)
            }
            console.log('Item deleted successfully')
        fetchData()
    }

        
    const handleEdit = (id: number | undefined)=>{

       const editItem = data.find((item)=> id===item.ID)
        console.log(editItem?.ID)
        if(editItem){
            setLocationData({
            location_name:editItem?.location_name,
            location_code:editItem?.location_code
            })
        
            setEditFlag(true)
            setEditableItem(editItem)
        }

    }


    const handleUpdate = async()=>{

        console.log(editableItem?.ID)
        const res = await fetch(`http://localhost:3000/api/locations/${editableItem?.ID}`,{

                method: 'PUT',
                headers:{
                "Content-Type": "application/json",

            },
            body: JSON.stringify(locationData)

        })
        
        if(!res.ok){
            throw new Error(`HTTP error! status: ${res.status}`)
        }

        console.log(await res.json())

        setLocationData({
            location_name:"",
            location_code:"",
        })
        setEditFlag(false)
        setAddFlag(false)

    fetchData()

    }


    useEffect(()=>{
        fetchData()
    },[])

  return (
    <div className='container mt-4'>

        <p className='text-end'><button className='btn btn-sm btn-success' onClick={()=> setAddFlag(!addFlag)}>+ Add</button></p>

        {(addFlag || editFlag) && <div className='mr-2 mx-auto border border-secondary rounded-3 p-2' style={{maxWidth:"500px"}}>

            <div className='form-control border-0' >
                <label className='me-2'>Location Name</label>
                <input type='text' value={locationData.location_name} onChange={(e)=>setLocationData({
                    ...locationData,
                    location_name:e.target.value
                    })} style={{background:"#fff", color:"#000"}}/>
            </div>

            <div className='form-control border-0'>
                <label className='me-2'>Location Code</label>
                <input type='text' value={locationData.location_code} onChange={(e)=>setLocationData({
                    ...locationData,
                    location_code:e.target.value
                    })} style={{background:"#fff", color:"#000"}}/>
            </div>

            <p className='text-end'>
                {editFlag?<button className='btn btn-sm btn-primary' onClick={handleUpdate}>Update</button>
                :
                <button className='btn btn-sm btn-primary' onClick={addLocation}>Submit</button>
                }
            </p>

        </div>}

        <table className='table'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Location Name</th>
                    <th>Location Code</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {data?.map((item, index)=>(

                    <tr key={item.ID}>
                        <td>{index+1}</td>
                        <td>{item.location_name}</td>
                        <td>{item.location_code}</td>
                        <td>
                            <button className='btn btn-sm btn-secondary'>Veiw</button>&nbsp;
                            <button className='btn btn-sm btn-primary' onClick={()=>handleEdit(item.ID)}>Edit</button>&nbsp;
                            <button className='btn btn-sm btn-danger' onClick={()=>handleDelete(item.ID)}>Delete</button>&nbsp;
                        </td>
                    </tr>

                ))

                }
            </tbody>
        </table>

    </div>
  )
}

export default Page