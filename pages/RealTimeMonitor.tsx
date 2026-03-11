import React from 'react';
import { BarChart2, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';

const pieData = [
  { name: '在线', value: 0, color: '#22c55e' }, // Green
  { name: '忙碌', value: 0, color: '#f97316' },
  { name: '小休', value: 0, color: '#ef4444' },
];

const mockLineData = [
  { x: 0, y: 0 }, { x: 1, y: 5 }, { x: 2, y: 15 }, { x: 3, y: 3 }, { x: 4, y: 8 }, { x: 5, y: 2 }
];

export const RealTimeMonitorPage = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
         实时监控 <span className="ml-4 text-xs font-normal text-gray-500">12秒后自动刷新数据</span>
      </h1>
      
      {/* Filters */}
      <div className="flex space-x-4 mb-6">
        <select className="bg-white border border-gray-200 text-sm px-4 py-1.5 rounded outline-none w-48 text-gray-600">
           <option>会话来源 请选择</option>
        </select>
        <button className="bg-blue-600 text-white px-6 py-1.5 rounded text-sm hover:bg-blue-700">查询</button>
        <button className="bg-white border border-blue-600 text-blue-600 px-6 py-1.5 rounded text-sm hover:bg-blue-50">重置</button>
      </div>

      <div className="flex gap-6 mb-6">
         {/* Left Column: Realtime Data Cards */}
         <div className="flex-1 space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
               <div className="flex items-center mb-6">
                  <div className="w-1 h-4 bg-blue-600 mr-2 rounded"></div>
                  <h3 className="font-bold text-gray-800">实时接待数据</h3>
               </div>
               
               <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">当前会话数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">5</div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">当前机器人会话数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">5</div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">当前转人工会话数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">0</div>
                     <div className="mt-4 text-xs text-gray-400 space-y-1">
                        <div>人工接待中: 0</div>
                        <div>排队中: 0</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
               <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center">
                    <div className="w-1 h-4 bg-blue-600 mr-2 rounded"></div>
                    <h3 className="font-bold text-gray-800">今日会话数据</h3>
                 </div>
                 <span className="text-xs text-gray-400">统计数据为截至目前数据</span>
               </div>
               
               <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">会话总数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">28</div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">转人工会话数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">8</div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                     <div className="text-gray-500 text-sm mb-2 flex items-center">人工接待数 <Info size={14} className="ml-1"/></div>
                     <div className="text-4xl font-bold text-gray-800">0</div>
                  </div>
               </div>
               
               {/* Mock Line Chart */}
               <div className="h-24 mt-4 w-full relative overflow-hidden">
                   <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockLineData}>
                         <Line type="monotone" dataKey="y" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                   </ResponsiveContainer>
                   <div className="absolute inset-x-0 bottom-0 h-px bg-gray-100"></div>
                   <div className="absolute inset-x-0 bottom-1/2 h-px bg-gray-50"></div>
                   <div className="text-xs text-gray-300 absolute left-0 bottom-0">6</div>
                   <div className="text-xs text-gray-300 absolute left-0 bottom-8">8</div>
                   <div className="text-xs text-gray-300 absolute left-0 top-0">10</div>
               </div>
            </div>
         </div>

         {/* Right Column: Status & Stats */}
         <div className="w-1/3 space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200 min-h-[300px]">
               <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                      <div className="w-1 h-4 bg-blue-600 mr-2 rounded"></div>
                      <h3 className="font-bold text-gray-800">客服在线情况</h3>
                  </div>
                  <button className="text-blue-600 text-sm hover:underline">成员管理</button>
               </div>
               
               <div className="flex items-center justify-center relative h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[{value: 100}]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                      >
                         <Cell fill="#e5e7eb" /> {/* Empty state gray */}
                      </Pie>
                      {/* Overlay real data if needed, currently 0 so showing gray ring logic simulation */}
                      <Pie
                         data={[{value: 1}]} // Fake thin slice to show color legend logic if needed or just colored ring
                         cx="50%"
                         cy="50%"
                         innerRadius={60}
                         outerRadius={80}
                         dataKey="value"
                      >
                          <Cell fill="#ef4444" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute flex flex-col items-center">
                     <span className="text-gray-500 text-xs mb-1">在线</span>
                     <span className="text-3xl font-bold text-gray-800">0</span>
                  </div>
               </div>
               
               <div className="flex justify-center space-x-6 mt-2">
                  <div className="flex items-center text-xs text-gray-600"><span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> 示闲</div>
                  <div className="flex items-center text-xs text-gray-600"><span className="w-2 h-2 rounded-full bg-orange-500 mr-2"></span> 示忙</div>
                  <div className="flex items-center text-xs text-gray-600"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span> 小休</div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                      <div className="w-1 h-4 bg-blue-600 mr-2 rounded"></div>
                      <h3 className="font-bold text-gray-800">今日接待情况</h3>
                  </div>
                  <span className="text-xs text-gray-400">统计数据为截至目前数据</span>
               </div>
               
               <div className="space-y-4 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-50">
                     <span className="text-gray-600">平均首次响应时长</span>
                     <span className="font-mono text-gray-800">00:00:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-50">
                     <span className="text-gray-600">平均响应时长</span>
                     <span className="font-mono text-gray-800">00:00:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-50">
                     <span className="text-gray-600">平均排队时长</span>
                     <span className="font-mono text-gray-800">00:00:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-50">
                     <span className="text-gray-600">平均会话时长</span>
                     <span className="font-mono text-gray-800">00:00:00</span>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200 min-h-[160px]">
               <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                      <div className="w-1 h-4 bg-blue-600 mr-2 rounded"></div>
                      <h3 className="font-bold text-gray-800">今日满意度评价</h3>
                  </div>
                   <span className="text-xs text-gray-400">统计数据为截至目前数据</span>
               </div>
               {/* Partial Arc Chart */}
               <div className="h-32 relative overflow-hidden flex justify-center items-end">
                  <div className="w-48 h-24 bg-gray-100 rounded-t-full relative overflow-hidden">
                     <div className="absolute bottom-0 left-0 w-full h-full bg-blue-600 origin-bottom scale-0" style={{transform: 'scale(1)'}}></div> {/* Full blue for demo */}
                      <div className="absolute bottom-0 left-0 right-0 top-0 border-[20px] border-blue-600 border-b-0 rounded-t-full"></div>
                      <div className="absolute bottom-0 left-0 right-0 top-0 border-[20px] border-orange-500 border-b-0 rounded-t-full" style={{clipPath: 'polygon(0 0, 30% 0, 50% 100%, 0 100%)'}}></div> 
                  </div>
                  <div className="absolute bottom-4 right-4 text-xs flex items-center"><span className="w-2 h-2 bg-blue-600 rounded-full mr-1"></span> 一星</div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
