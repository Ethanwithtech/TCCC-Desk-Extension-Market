import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Info, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const areaData = [
  { name: '12-29', total: 20, manual: 0, valid: 0 },
  { name: '12-30', total: 32, manual: 12, valid: 0 },
  { name: '12-31', total: 20, manual: 5, valid: 0 },
  { name: '01-01', total: 5, manual: 0, valid: 0 },
  { name: '01-02', total: 5, manual: 0, valid: 0 },
  { name: '01-03', total: 15, manual: 0, valid: 0 },
  { name: '01-04', total: 35, manual: 0, valid: 0 },
  { name: '01-05', total: 22, manual: 0, valid: 0 },
];

const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#3b82f6'];

export const DashboardPage = () => {
  const { t } = useLanguage();
  
  const pieData = [
    { name: t('dashboard.oneStar'), value: 20 },
    { name: t('dashboard.twoStar'), value: 10 },
    { name: t('dashboard.threeStar'), value: 5 },
    { name: t('dashboard.fourStar'), value: 15 },
    { name: t('dashboard.fiveStar'), value: 50 },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">{t('dashboard.title')}</h1>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center space-x-4">
        <div className="flex border-b border-blue-600">
           <button className="px-4 py-2 text-blue-600 font-medium">{t('dashboard.sessionAnalysis')}</button>
        </div>
        <button className="px-4 py-2 text-gray-500 hover:text-gray-700">{t('dashboard.agentAnalysis')}</button>
        <button className="px-4 py-2 text-gray-500 hover:text-gray-700">{t('dashboard.botAnalysis')}</button>
        
        <div className="ml-auto flex items-center space-x-3">
          <div className="flex items-center border border-gray-300 rounded px-3 py-1.5 bg-white">
            <span className="text-gray-500 text-sm mr-2">{t('dashboard.time')}</span>
            <input type="text" value="2025/12/29 ~ 2026/01/05" className="text-sm outline-none w-48" readOnly />
          </div>
          <button className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700">{t('common.query')}</button>
          <button className="border border-gray-300 text-gray-600 px-4 py-1.5 rounded text-sm hover:bg-gray-50">{t('common.reset')}</button>
          <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded text-sm hover:bg-blue-50">{t('common.export')}</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center text-gray-500 text-sm mb-2">
            {t('dashboard.totalSessions')} <Info size={14} className="ml-1" />
          </div>
          <div className="text-3xl font-bold text-gray-800">225</div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center text-gray-500 text-sm mb-2">
            {t('dashboard.manualReceptions')} <Info size={14} className="ml-1" />
          </div>
          <div className="text-3xl font-bold text-gray-800">24</div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200">
           <div className="flex items-center text-gray-500 text-sm mb-2">
            {t('dashboard.validManualSessions')} <Info size={14} className="ml-1" />
          </div>
          <div className="text-3xl font-bold text-gray-800">0</div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
         <div className="h-80 w-full">
           <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={areaData}>
               <defs>
                 <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                 </linearGradient>
               </defs>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
               <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
               <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
               <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
               <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" name={t('dashboard.totalVolume')} />
               <Area type="monotone" dataKey="manual" stroke="#22c55e" strokeWidth={2} fillOpacity={0} name={t('dashboard.manualVolume')} />
               <Area type="monotone" dataKey="valid" stroke="#eab308" strokeWidth={2} fillOpacity={0} name={t('dashboard.validVolume')} />
             </AreaChart>
           </ResponsiveContainer>
         </div>
         <div className="flex justify-center mt-4 space-x-6">
           <div className="flex items-center text-xs text-gray-600">
             <span className="w-3 h-1 bg-blue-500 rounded-full mr-2"></span> {t('dashboard.totalVolume')}
           </div>
           <div className="flex items-center text-xs text-gray-600">
             <span className="w-3 h-1 bg-green-500 rounded-full mr-2"></span> {t('dashboard.manualVolume')}
           </div>
           <div className="flex items-center text-xs text-gray-600">
             <span className="w-3 h-1 bg-yellow-500 rounded-full mr-2"></span> {t('dashboard.validVolume')}
           </div>
         </div>
      </div>
      
      {/* Bottom Charts */}
      <div className="grid grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-lg border border-gray-200 h-64">
           <h3 className="text-gray-800 font-bold mb-4 flex items-center"><span className="p-1 bg-blue-100 rounded mr-2"><Info size={12} className="text-blue-600"/></span> {t('dashboard.avgQueueTime')}</h3>
           {/* Placeholder for bar chart */}
         </div>
         <div className="bg-white p-6 rounded-lg border border-gray-200 h-64">
           <h3 className="text-gray-800 font-bold mb-4 flex items-center"><span className="p-1 bg-blue-100 rounded mr-2"><Info size={12} className="text-blue-600"/></span> {t('dashboard.avgSessionTime')}</h3>
         </div>
         <div className="bg-white p-6 rounded-lg border border-gray-200 h-64 flex flex-col">
            <h3 className="text-gray-800 font-bold mb-4 flex items-center"><span className="p-1 bg-blue-100 rounded mr-2"><Info size={12} className="text-blue-600"/></span> {t('dashboard.satisfaction')}</h3>
            <div className="flex-1 flex items-center justify-center relative">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="100%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute bottom-0 text-center">
                <span className="text-gray-400 text-xs">{t('dashboard.oneStar')}</span>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};
