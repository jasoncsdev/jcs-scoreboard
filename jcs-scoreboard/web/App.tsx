import { useState, useEffect } from 'react'
import { useNuiEvent } from './hooks/useNui'
import { fetchNui } from './hooks/useNui'

interface Heist {
  name: string
  available: boolean
}

interface ServerData {
  totalPlayers: number
  emsOnline: number
  policeOnline: number
  heists: Heist[]
}

const defaultData: ServerData = {
  totalPlayers: 0,
  emsOnline: 0,
  policeOnline: 0,
  heists: []
}

export default function App(): JSX.Element {
  const [serverData, setServerData] = useState<ServerData>(defaultData)
  const [visible, setVisible] = useState(false)
  const [isDebug] = useState(typeof (window as any).GetParentResourceName !== 'function')

  console.log('App rendered, visible:', visible, 'isDebug:', isDebug)

  useEffect(() => {
    if (isDebug) {
      setVisible(true)
      setServerData({
        totalPlayers: 45,
        emsOnline: 3,
        policeOnline: 5,
        heists: [
          { name: 'Diamond Heist', available: true },
          { name: 'Bank Robbery', available: true },
          { name: 'Fleeca Job', available: true },
          { name: 'Jewelry Store', available: false }
        ]
      })
    }
  }, [isDebug])

  useNuiEvent('setVisible', (data: any) => {
    const newVisible = data?.data?.visible
    console.log('setVisible event received, data:', data, 'extracted visible:', newVisible)
    setVisible(newVisible === true)
  })

  useNuiEvent('updateServerData', (data: any) => {
    const newData = data?.data ?? defaultData
    console.log('updateServerData event received:', newData)
    console.log('Heists count:', newData.heists?.length)
    setServerData(newData)
  })

   const handleClose = () => {
     setVisible(false)
   }

   if (!visible) return <></>

   return (
     <div className="fixed top-8 right-8">
       <main className="w-96 bg-gradient-to-b from-zinc-900 to-black rounded-lg border border-zinc-800 p-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
         {/* Header */}
         <div className="mb-8 flex items-center justify-between">
           <div>
             <h1 className="text-2xl font-bold text-white mb-2">Server Status</h1>
             <div className="h-1 w-24 bg-blue-500 rounded"></div>
           </div>
           <button
             onClick={handleClose}
             className="text-zinc-400 hover:text-white transition-colors ml-4 flex-shrink-0"
           >
             ✕
           </button>
         </div>

        {/* Stats Grid */}
        <div className="space-y-3 mb-8">
          {/* Total Players */}
          <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4">
            <p className="text-zinc-400 text-xs uppercase tracking-wide mb-1">Total Players</p>
            <p className="text-3xl font-bold text-white">{serverData.totalPlayers}</p>
          </div>

          {/* EMS Online */}
          <div className="bg-zinc-800/50 border border-green-900/50 rounded-lg p-4">
            <p className="text-green-400 text-xs uppercase tracking-wide mb-1">EMS Online</p>
            <p className="text-3xl font-bold text-green-400">{serverData.emsOnline}</p>
          </div>

          {/* Police Online */}
          <div className="bg-zinc-800/50 border border-blue-900/50 rounded-lg p-4">
            <p className="text-blue-400 text-xs uppercase tracking-wide mb-1">Police Online</p>
            <p className="text-3xl font-bold text-blue-400">{serverData.policeOnline}</p>
          </div>
        </div>

        {/* Heists Section */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">Available Heists</h2>
          <div className="space-y-2">
            {serverData.heists.map((heist, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all text-sm ${
                  heist.available
                    ? 'bg-green-900/20 border-green-700/50'
                    : 'bg-red-900/20 border-red-700/50'
                }`}
              >
                <p className="font-semibold text-white">{heist.name}</p>
                <div
                  className={`font-bold px-2 py-1 rounded text-xs ${
                    heist.available
                      ? 'bg-green-600 text-white'
                      : 'bg-red-600 text-white'
                  }`}
                >
                  {heist.available ? 'YES' : 'NO'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
