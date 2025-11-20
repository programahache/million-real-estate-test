import React from 'react'
import { getProperties } from '../../lib/propertiesApi'
import PropertiesSection from '../../components/PropertiesSection'

async function page() {
    const properties = await getProperties()
    return (
        <>
            <div className='flex flex-col gap-4 mt-2'>
                <div>
                    <h2 className='text-xl font-bold text-gray-500'>Propiedades</h2>
                </div>
                <PropertiesSection initialProperties={properties} />
            </div>
        </>
    )
}

export default page