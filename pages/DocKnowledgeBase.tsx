import React, { useState, useRef } from 'react';
import { 
  FileText, Plus, Search, Download, Trash2, X, Upload, 
  HelpCircle, File, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface DocItem {
  id: string;
  name: string;
  format: string;
  size: string;
  language: string;
  uploadedAt: string;
  isEnabled: boolean;
}

const initialDocs: DocItem[] = [
  {
    id: 'doc-1',
    name: 'GoCar Articles',
    format: '.docx',
    size: '16.4KB',
    language: 'English',
    uploadedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
  {
    id: 'doc-2',
    name: 'Product FAQ Guide',
    format: '.pdf',
    size: '2.1MB',
    language: 'English',
    uploadedAt: '2026-03-04 10:22:15',
    isEnabled: true,
  },
  {
    id: 'doc-3',
    name: 'Customer Service Manual',
    format: '.txt',
    size: '45.2KB',
    language: 'Bahasa Melayu',
    uploadedAt: '2026-03-03 08:11:30',
    isEnabled: true,
  },
];

const contentLanguageTabs = [
  { id: 'English', label: 'English', isDefault: true },
  { id: 'Bahasa Melayu', label: 'Bahasa Melayu', isDefault: false },
];

export const DocKnowledgeBase: React.FC = () => {
  const { t } = useLanguage();
  const [docs, setDocs] = useState<DocItem[]>(initialDocs);
  const [activeLanguageTab, setActiveLanguageTab] = useState('English');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = docs.filter(doc => {
    const matchesSearch = searchQuery === '' || 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = doc.language === activeLanguageTab;
    return matchesSearch && matchesLang;
  });

  const handleToggleDoc = (id: string) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, isEnabled: !d.isEnabled } : d));
  };

  const handleDeleteDoc = (id: string) => {
    if (window.confirm(t('doc.confirmDelete'))) {
      setDocs(prev => prev.filter(d => d.id !== id));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setUploadFiles(prev => [...prev, ...files]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setUploadFiles(prev => [...prev, ...files]);
    }
  };

  const handleUpload = () => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newDocs: DocItem[] = uploadFiles.map((file, i) => ({
      id: `doc-${Date.now()}-${i}`,
      name: file.name.replace(/\.[^/.]+$/, ''),
      format: '.' + file.name.split('.').pop(),
      size: file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)}MB` 
        : `${(file.size / 1024).toFixed(1)}KB`,
      language: activeLanguageTab,
      uploadedAt: now,
      isEnabled: true,
    }));
    setDocs(prev => [...newDocs, ...prev]);
    setUploadFiles([]);
    setShowUploadModal(false);
  };

  const removeUploadFile = (index: number) => {
    setUploadFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Page Title */}
      <div className="px-8 pt-6 pb-4 flex items-center">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
          <FileText size={18} className="text-blue-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">{t('doc.title')}</h1>
      </div>

      <div className="flex-1 mx-8 mb-6 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        {/* Language Tabs */}
        <div className="px-6 pt-4 border-b border-gray-100">
          <div className="flex items-center space-x-1 mb-0">
            {contentLanguageTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveLanguageTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative ${
                  activeLanguageTab === tab.id
                    ? 'text-blue-600 bg-white border border-gray-200 border-b-white -mb-px z-10'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.label}
                {tab.isDefault && activeLanguageTab === tab.id && (
                  <span className="ml-2 text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">{t('faq.default')}</span>
                )}
              </button>
            ))}
            <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <HelpCircle size={16} />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="px-6 py-3 flex items-center justify-between border-b border-gray-100">
          <button 
            onClick={() => { setUploadFiles([]); setShowUploadModal(true); }}
            className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-full text-sm hover:bg-blue-50 transition-colors font-medium"
          >
            {t('doc.addDocument')}
          </button>
          
          <div className="relative">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('doc.searchPlaceholder')}
              className="border border-gray-300 rounded-lg pl-3 pr-9 py-1.5 text-sm w-48 focus:outline-none focus:border-blue-400"
            />
            <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-sm text-gray-500">
                <th className="px-6 py-3 font-medium">{t('doc.fileName')}</th>
                <th className="px-4 py-3 font-medium w-28">{t('doc.fileFormat')}</th>
                <th className="px-4 py-3 font-medium w-28">{t('doc.fileSize')}</th>
                <th className="px-4 py-3 font-medium w-24">{t('doc.status')}</th>
                <th className="px-4 py-3 font-medium w-48 text-center">{t('doc.operations')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-20">
                    <div className="text-gray-400">
                      <FileText size={40} className="mx-auto mb-3 text-gray-300" />
                      <p className="font-medium">{t('doc.noData')}</p>
                      <p className="text-sm mt-1">{t('doc.noDataHint')}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredDocs.map(doc => (
                  <tr key={doc.id} className="border-t border-gray-100 hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-800">{doc.name}</span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">{doc.format}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{doc.size}</td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-medium flex items-center ${doc.isEnabled ? 'text-green-600' : 'text-gray-400'}`}>
                        {doc.isEnabled && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>}
                        {doc.isEnabled ? t('doc.enabled') : t('doc.disabled')}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center space-x-3 text-sm">
                        <button className="text-blue-600 hover:text-blue-700 hover:underline">
                          {t('doc.download')}
                        </button>
                        <button 
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="text-red-500 hover:text-red-600 hover:underline"
                        >
                          {t('doc.delete')}
                        </button>
                        <button 
                          onClick={() => handleToggleDoc(doc.id)}
                          className="text-gray-500 hover:text-gray-700 hover:underline"
                        >
                          {doc.isEnabled ? t('doc.disable') : t('doc.enable')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="px-6 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>{t('doc.total')} {filteredDocs.length} {t('doc.items')}</span>
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <span>50</span>
              <select className="ml-1 border-none text-sm text-gray-500 bg-transparent focus:outline-none">
                <option>▾</option>
              </select>
              <span className="ml-1">{t('doc.perPage')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center">
                <ChevronsLeft size={12} />
              </button>
              <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center">
                <ChevronLeft size={12} />
              </button>
              <input type="text" defaultValue="1" className="w-10 h-7 border border-gray-300 rounded text-center text-sm focus:outline-none focus:border-blue-400" />
              <span className="text-gray-400">/ 1{t('doc.page')}</span>
              <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center">
                <ChevronRight size={12} />
              </button>
              <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center">
                <ChevronsRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-[520px] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">{t('doc.uploadTitle')}</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {/* Drag & Drop Zone */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
                  dragOver 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                <Upload size={36} className="mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600 font-medium">{t('doc.dragHint')}</p>
                <p className="text-xs text-gray-400 mt-2">{t('doc.uploadHint')}</p>
                <input 
                  ref={fileInputRef}
                  type="file" 
                  className="hidden" 
                  multiple
                  accept=".docx,.pdf,.txt,.md"
                  onChange={handleFileSelect}
                />
              </div>

              {/* Selected Files */}
              {uploadFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadFiles.map((file, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2">
                      <div className="flex items-center">
                        <File size={16} className="text-blue-500 mr-2" />
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <span className="text-xs text-gray-400 ml-2">
                          ({file.size > 1024 * 1024 
                            ? `${(file.size / (1024 * 1024)).toFixed(1)}MB` 
                            : `${(file.size / 1024).toFixed(1)}KB`})
                        </span>
                      </div>
                      <button onClick={() => removeUploadFile(i)} className="text-gray-400 hover:text-red-500">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
              <button 
                onClick={() => setShowUploadModal(false)}
                className="px-5 py-2 border border-gray-300 text-gray-600 rounded-lg text-sm hover:bg-gray-100"
              >
                {t('doc.cancel')}
              </button>
              <button 
                onClick={handleUpload}
                disabled={uploadFiles.length === 0}
                className={`px-5 py-2 rounded-lg text-sm ${
                  uploadFiles.length > 0 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {t('doc.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
