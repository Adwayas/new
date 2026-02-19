import React, { useEffect, useState } from 'react'
import './Recipee.css'
const Recipe = () => {

    let [recipes,setRecipes]=useState([])
    let[loading,setLoading]=useState(true)
    let[error,setError]=useState(null)

    useEffect(()=>{
        fetch(`https://dummyjson.com/recipes`)
        .then(res=>res.json())
        .then (data=>{
            setRecipes(data.recipes)
            setLoading(false)
        })
        .catch(err=>{
            setError("something went wrong")
            setLoading(false)
        })
    },[])
    if(loading) return <h2>loading...</h2>
    if(error)return <h2>error</h2>
    return (
        <div>
            <div className='app'>
                <header className='header'>

                    <div className='logo'>

                        Dribble
                    </div>
                </header>

                <main className='card'>
                {
                    recipes.map((ele)=>{
                        return(
                            <div className='a'>
                                <div className='cardd' key={ele.id}>
                                <div className='image' style={{ backgroundImage: `url(${ele.image})` }}></div>
                                <div className='card-content'>
                                    <div className='recipe-name'>{ele.name}</div>
                                    <span className='cuisine'>{ele.cuisine}</span>
                                </div>
                            </div>
                            </div>
                        )
                    })
                }
                </main>
            </div>
        </div>
    )
}

export default Recipe
