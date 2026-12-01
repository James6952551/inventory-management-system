import Header from "@/components/Header";
import { statsHeaderItems } from "@/constants"
import { getStores } from "./actions";
import StoreView from "./store-view";

export const instant = false;

export default async function StorePage() {
    const stores = await getStores()

    const storeConfig = statsHeaderItems.find(item => item.pageTitle === "Store")

    // Safe fallback check in case the config is missing
    if (!storeConfig) {
        return <div>Configuration not found for Store page.</div>
    }

    const stats = [
        { 
            cardTitle: 'Total Active Locations',
            value: stores.length,
            subline: 'Stores shown in this view'
        },
        {
            cardTitle: 'Primary Hub',
            value: stores[0].name,
            subline: 'Main warehouse'
        },
    ]

    return (
        <div className="bg-gray-50 w-full">
            {/* Header */}
            <Header />
            <StoreView 
                stores={stores}
                storeConfig={storeConfig}   
                stats={stats} 
            />
        </div>
    )
}
         
    
