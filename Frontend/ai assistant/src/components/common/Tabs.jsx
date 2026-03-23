import React from 'react'

const Tabs = ({tabs,activeTab,setActiveTab}) => {
  return (
    <div className='w-full'>
      <div className='relative border-b border-slate-200'>
        <nav className='flex gap-8'>
          {tabs.map((tab)=>{
            return (
              <button 
                key={tab.name}
                onClick={()=>setActiveTab(tab.name)}
                className={`group relative pb-3 text-sm font-medium transition-colors duration-200 ${
                  activeTab===tab.name
                    ?"text-emerald-600"
                    :"text-slate-500 hover:text-slate-900"
                }`}
              >
                <span>{tab.label}</span>

                {/* underline */}
                <div
                  className={`absolute left-0 bottom-0 h-[2px] w-full rounded-full transition-all duration-200 ${
                    activeTab===tab.name
                      ? "bg-emerald-500"
                      : "bg-transparent group-hover:bg-slate-300"
                  }`}
                />
              </button>
            )
          })}
        </nav>
      </div>

      {/*content of tab display */}
      <div className='py-4'>
        {tabs.map((tab)=>{
          if(tab.name===activeTab){
            return(
              <div key={tab.name}>
                {tab.content}
              </div>
            )
          }
          return null
        })}
      </div>
    </div>
  )
}

export default Tabs