"use client"

import { useEffect, useState } from "react"

// TYPE (important in TS)
type Product = {
  id: number
  title: string
  price: number
  description: string
}

export default function Home() {

  const API = "https://ecommerce-app-backend-drab.vercel.app/"

  const [products, setProducts] = useState<Product[]>([])
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [editId, setEditId] = useState<number | null>(null)

  const fetchProducts = async () => {
    const res = await fetch(`${API}/products`)
    const data: Product[] = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const resetForm = () => {
    setTitle("")
    setPrice("")
    setDescription("")
    setEditId(null)
  }

  const addProduct = async () => {
    await fetch(`${API}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price, description })
    })

    fetchProducts()
    resetForm()
  }

  const deleteProduct = async (id: number) => {
    await fetch(`${API}/products/${id}`, {
      method: "DELETE"
    })

    fetchProducts()
  }

  const editProduct = (p: Product) => {
    setEditId(p.id)
    setTitle(p.title)
    setPrice(p.price.toString())
    setDescription(p.description)
  }

  const updateProduct = async () => {
    await fetch(`${API}/products/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        price,
        description
      })
    })

    fetchProducts()
    resetForm()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* HEADER */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold">🛒 Ecommerce Dashboard</h1>
        <p className="text-gray-400 mt-2">Manage your products easily</p>
      </div>

      {/* FORM */}
      <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20">

        <input
          className="w-full mb-3 p-3 rounded-lg bg-black/40 border border-gray-600 outline-none"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full mb-3 p-3 rounded-lg bg-black/40 border border-gray-600 outline-none"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <textarea
          className="w-full mb-3 p-3 rounded-lg bg-black/40 border border-gray-600 outline-none"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={editId ? updateProduct : addProduct}
          className={`w-full p-3 rounded-lg font-bold transition ${
            editId ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {editId ? "Update Product" : "Add Product"}
        </button>

      </div>

      {/* PRODUCTS */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-4">

        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 hover:scale-[1.02] transition"
          >

            <h2 className="text-xl font-bold">{p.title}</h2>
            <p className="text-green-400 font-semibold mt-1">Rs {p.price}</p>
            <p className="text-gray-300 mt-2 text-sm">{p.description}</p>

            <div className="flex gap-3 mt-4">

              <button
                onClick={() => editProduct(p)}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded-lg font-semibold"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(p.id)}
                className="flex-1 bg-red-500 hover:bg-red-600 py-2 rounded-lg font-semibold"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}
