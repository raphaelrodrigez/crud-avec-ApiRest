import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function Tableau(){
    const [useData, setUseData] = useState([])
    const [newData, setNewData] = useState({
        name : "",
        categorie: "",
        prix : "",
        image : null,
        imageUrl : ""
    })
        const categories = [
        {id: 1, name: "Femme"},
        {id: 2, name: "Homme"},
        {id: 3, name: "Enfant"},
    ]
    const [cat] = useState(categories)
    const [idEdite, setIdEdite] = useState(0)

    const fetchItems = async()=>{
        const reponse = await axios.get("http://localhost:3001/items")
        setUseData(reponse.data)
        console.log(reponse.data)
    }

    useEffect(()=>{
        fetchItems()
    },[])

    const handleDelete = async(id)=>{
        try{
            let reponse;
            const confirmDelete = window.confirm("voulez vous vraiment supprimer cet element ???")
            if(confirmDelete){
                reponse = await axios.delete(`http://localhost:3001/items/${id}`)
                setUseData(useData.filter((item)=>(
                    item.id !== id
                )))
            }
        }catch(error){
            console.log("error")
        }
    }
    const handleSubmit =async(e)=>{
        e.preventDefault()
        try{
            if(newData.name === "" || newData.categorie === "" || newData.prix === ""){
                alert("veillez complete tut les champs")
                return
            }
            let reponse;
            const newD = {
            name : newData.name,
            categorie: newData.categorie,
            prix : newData.prix,
            image : newData.imageUrl
            }
            if(idEdite){
             reponse = await axios.put(`http://localhost:3001/items/${idEdite}`, newD)
                setUseData(useData.map((item)=>(
                    item.id === idEdite ? reponse.data : item 
                )))
                alert("donnee modifier avec success")
            }else{
            reponse = await axios.post("http://localhost:3001/items", newD)
                setUseData(prev=>([
                    ...prev, reponse.data
                ]))
                alert("donnee ajouter avec succes")
                setNewData({
                    name : "",
                    categorie: "",
                    prix : "",
                    image : null,
                    imageUrl : ""
                })
            }
        }catch(err){
            console.log(err)
        }
    }
    const handleChange =(e)=>{
        const {name, value, files} = e.target
        if(name === "image"){
            const file = files[0]
            setNewData(prev=>({
                ...prev,
                    image: file,
                    imageUrl : file ? URL.createObjectURL(file) : ''
                
            }))
        }else{
            setNewData(prev=>({
                ...prev, [name]: value
            }))
        }
    }

    const handleEdite=(item)=>{
        setIdEdite(item.id)
        setNewData({
            name: item.name,
            categorie: item.categorie,
            prix: item.prix,
            image: item.imageUrl || item.image
        })
    }
    const handleAnnuler=()=>{
        setIdEdite(null)
        setNewData({
            name : "",
            categorie: "",
            prix : "",
            image : null,
            imageUrl : ""
        })
    }
    return(
        <>
              <form onSubmit={handleSubmit} className='flex flex-col gap-2 border-black' style={{ width: "50%", margin: "auto" }}>
                 <label>Name:
                     <input type="text" name="name" value={newData.name} onChange={handleChange}  placeholder="Entrez le nom de l'article"/>
                 </label>
                 <label>Categorie:
                     <select name="categorie" value={newData.categorie} onChange={handleChange}  required>
                         <option >Choisissez une categorie</option>
                         {cat.map((item)=>(
                             <option key={item.id}>{item.name}</option>
                         ))}
                     </select>
                 </label>
                 <label>Prix:
                         <input type="number" value={newData.prix} onChange={handleChange}  name="prix" placeholder="Entrez le prix de l'article"/>
                 </label>
                 <label>Image:
                     <input type="file" name="image" onChange={handleChange}  accept="image/*"/>
                 </label>
                 {newData.imageUrl &&
                 <img width={100} src={newData.imageUrl} alt="preview"/>
                 }
                 <button type="submit">{idEdite ? "Modifier" : "Ajouter"}</button>
                 {idEdite && 
                 <button type="button" onClick={()=>{handleAnnuler()}}>Annuler</button>
                 }
             </form> 
        <table>
            <thead>
                <tr>
                    <td>ID</td>
                    <td>NAME</td>
                    <td>CATEGORIES</td>
                    <td>PRIX</td>
                    <td>IMAGES</td>
                    <td>ACTIONS</td>
                </tr>
            </thead>
            <tbody>
                {useData.map((item)=>(

                <tr key={item.id}>
                    <th>{item.id}</th>
                    <th>{item.name}</th>
                    <th>{item.categorie}</th>
                    <th>{item.prix}$</th>
                    <th>{item.image 
                    ?
                    <img width={50} src= {item.image} alt={item.name}/>
                    :
                    <span>pas d'Image</span>
                    }</th>
                    <th>
                        <button onClick={()=> handleDelete(item.id)} className='bg-red-500 p-2'>Supprimer</button>
                        <button onClick={()=> handleEdite(item)} className='bg-green-500 p-2'>Modifier</button>
                    </th>

                </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}