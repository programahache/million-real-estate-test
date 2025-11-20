"use client"
import { useEffect, useState } from "react"
import { getFilteredProperties } from "../lib/propertiesApi"
import FilterBar from "./FilterBar"
import PropertyTable from "./PropertyTable"

export default function PropertiesSection({ initialProperties = [] }) {
  const [filters, setFilters] = useState({
    name: "",
    address: "",
    minPrice: "",
    maxPrice: "",
  })
  const [properties, setProperties] = useState(initialProperties)
  const [loading, setLoading] = useState(false)

  const search = async (partial = {}) => {
    const next = { ...filters, ...partial }
    setFilters(next)
    setLoading(true)
    try {
      const data = await getFilteredProperties({
        name: next.name || undefined,
        address: next.address || undefined,
        minPrice: next.minPrice || undefined,
        maxPrice: next.maxPrice || undefined,
      })
      setProperties(data)
    } catch (err) {
      console.error("Error aplicando filtros:", err)
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    const next = { name: "", address: "", minPrice: "", maxPrice: "" }
    setFilters(next)
    search(next)
  }

  useEffect(() => {
    if (initialProperties && initialProperties.length > 0) return
    search({})
  }, [])

  return (
    <>
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        onSearch={() => search({})}
        onClear={clear}
      />
      <PropertyTable
        properties={properties}
        onSearch={(partial) => search(partial)}
        loading={loading}
      />
    </>
  )
}
