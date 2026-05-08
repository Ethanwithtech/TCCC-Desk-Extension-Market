import React, { useState } from 'react';
import { 
  HelpCircle, Plus, ChevronDown, ChevronRight, Search, Filter, 
  Edit2, Trash2, MessageCircle, X, MoreHorizontal, FolderOpen
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  similarQuestions: string[];
  category: string;
  language: string;
  updatedAt: string;
  isEnabled: boolean;
}

interface FaqCategory {
  id: string;
  name: string;
  type: 'custom' | 'system';
  count?: number;
  children?: FaqCategory[];
}

// Mock Data
const initialFaqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'who is goat in basketball?',
    answer: 'The GOAT (Greatest of All Time) in basketball is widely debated, but Michael Jordan and LeBron James are most commonly cited.',
    similarQuestions: ['who is the best basketball player', 'greatest basketball player ever'],
    category: 'default',
    language: 'English',
    updatedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara mengecek status aplikasi saya sebagai Driver GoCar & GoRide?',
    answer: 'Anda dapat mengecek status aplikasi melalui menu Settings > Application Status di aplikasi driver.',
    similarQuestions: [],
    category: 'default',
    language: 'English',
    updatedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
  {
    id: 'faq-3',
    question: 'Masalah saya sudah teratasi. Bagaimana status tiket diperbarui?',
    answer: 'Status tiket akan otomatis diperbarui setelah konfirmasi dari tim support.',
    similarQuestions: ['ticket update status', 'how to check my ticket'],
    category: 'default',
    language: 'English',
    updatedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
  {
    id: 'faq-4',
    question: 'Saya kesulitan mendapatkan transaksi. Bagaimana cara meningkatkan peluang mendapatkan order?',
    answer: 'Pastikan Anda berada di area dengan permintaan tinggi dan aktifkan notifikasi order.',
    similarQuestions: [],
    category: 'default',
    language: 'English',
    updatedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
  {
    id: 'faq-5',
    question: '如何重置我的密码？',
    answer: '您可以通过登录页面点击"忘记密码"链接来重置密码。',
    similarQuestions: ['忘记密码怎么办', '怎么修改密码'],
    category: 'default',
    language: 'English',
    updatedAt: '2026-03-05 13:54:02',
    isEnabled: true,
  },
];

const initialCategories: FaqCategory[] = [
  { id: 'cat-kb', name: '', type: 'custom', children: [
    { id: 'cat-default', name: 'Default Knowledge Base', type: 'custom', count: 5 },
    { id: 'cat-goto-en', name: 'Goto English', type: 'custom', count: 0 },
    { id: 'cat-goto-indo', name: 'Goto Indo', type: 'custom', count: 0 },
  ]},
  { id: 'cat-corpus', name: '', type: 'system', children: [
    { id: 'cat-all-custom', name: '', type: 'system' },
    { id: 'cat-system-default', name: '', type: 'system' },
  ]},
];

// Language tabs for the FAQ page (content languages, not UI language)
const contentLanguageTabs = [
  { id: 'English', label: 'English', isDefault: true },
  { id: 'Bahasa Melayu', label: 'Bahasa Melayu', isDefault: false },
];

export const FaqKnowledgeBase: React.FC = () => {
  const { t } = useLanguage();
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [activeLanguageTab, setActiveLanguageTab] = useState('English');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterField, setFilterField] = useState('question');
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['cat-kb', 'cat-corpus']);
  const [selectedCategory, setSelectedCategory] = useState('cat-default');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'enabled' | 'disabled'>('all');
  
  // Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [modalForm, setModalForm] = useState({
    question: '',
    answer: '',
    similarQuestions: [''],
  });

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'enabled' && faq.isEnabled) ||
      (statusFilter === 'disabled' && !faq.isEnabled);
    return matchesSearch && matchesStatus;
  });

  const handleToggleFaq = (id: string) => {
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, isEnabled: !f.isEnabled } : f));
  };

  const handleDeleteFaq = (id: string) => {
    if (window.confirm(t('faq.confirmDelete'))) {
      setFaqs(prev => prev.filter(f => f.id !== id));
    }
  };

  const handleOpenAdd = () => {
    setEditingFaq(null);
    setModalForm({ question: '', answer: '', similarQuestions: [''] });
    setShowAddModal(true);
  };

  const handleOpenEdit = (faq: FaqItem) => {
    setEditingFaq(faq);
    setModalForm({
      question: faq.question,
      answer: faq.answer,
      similarQuestions: faq.similarQuestions.length > 0 ? faq.similarQuestions : [''],
    });
    setShowAddModal(true);
  };

  const handleSaveFaq = () => {
    if (!modalForm.question.trim()) return;
    
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const cleanSimilar = modalForm.similarQuestions.filter(q => q.trim());

    if (editingFaq) {
      setFaqs(prev => prev.map(f => f.id === editingFaq.id ? {
        ...f,
        question: modalForm.question,
        answer: modalForm.answer,
        similarQuestions: cleanSimilar,
        updatedAt: now,
      } : f));
    } else {
      const newFaq: FaqItem = {
        id: `faq-${Date.now()}`,
        question: modalForm.question,
        answer: modalForm.answer,
        similarQuestions: cleanSimilar,
        category: 'default',
        language: activeLanguageTab,
        updatedAt: now,
        isEnabled: true,
      };
      setFaqs(prev => [newFaq, ...prev]);
    }
    setShowAddModal(false);
  };

  const addSimilarQuestion = () => {
    setModalForm(prev => ({
      ...prev,
      similarQuestions: [...prev.similarQuestions, ''],
    }));
  };

  const updateSimilarQuestion = (index: number, value: string) => {
    setModalForm(prev => ({
      ...prev,
      similarQuestions: prev.similarQuestions.map((q, i) => i === index ? value : q),
    }));
  };

  const removeSimilarQuestion = (index: number) => {
    setModalForm(prev => ({
      ...prev,
      similarQuestions: prev.similarQuestions.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Page Title */}
      <div className="px-8 pt-6 pb-4 flex items-center">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
          <HelpCircle size={18} className="text-blue-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">{t('faq.title')}</h1>
      </div>

      <div className="flex flex-1 overflow-hidden px-8 pb-6">
        {/* Left: Category Tree */}
        <div className="w-64 bg-white rounded-xl border border-gray-200 shadow-sm mr-4 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4">
            {/* FAQ Categories */}
            <div className="mb-4">
              <div 
                className="flex items-center cursor-pointer text-sm font-medium text-gray-700 mb-2 hover:text-blue-600"
                onClick={() => toggleCategory('cat-kb')}
              >
                {expandedCategories.includes('cat-kb') ? <ChevronDown size={14} className="mr-1" /> : <ChevronRight size={14} className="mr-1" />}
                <FolderOpen size={14} className="mr-2 text-gray-400" />
                {t('faq.categories')}
              </div>
              
              {expandedCategories.includes('cat-kb') && (
                <div className="ml-5 space-y-1">
                  {initialCategories[0].children?.map(cat => (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded text-sm cursor-pointer transition-colors ${
                        selectedCategory === cat.id 
                          ? 'bg-blue-50 text-blue-600 font-medium' 
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {cat.name}
                    </div>
                  ))}
                  <button className="text-blue-600 text-sm hover:text-blue-700 mt-2 flex items-center">
                    <Plus size={12} className="mr-1" /> {t('faq.addCategory')}
                  </button>
                </div>
              )}
            </div>

            {/* Corpus Library */}
            <div>
              <div 
                className="flex items-center cursor-pointer text-sm font-medium text-gray-700 mb-2 hover:text-blue-600"
                onClick={() => toggleCategory('cat-corpus')}
              >
                {expandedCategories.includes('cat-corpus') ? <ChevronDown size={14} className="mr-1" /> : <ChevronRight size={14} className="mr-1" />}
                <FolderOpen size={14} className="mr-2 text-gray-400" />
                {t('faq.corpusLibrary')}
              </div>
              
              {expandedCategories.includes('cat-corpus') && (
                <div className="ml-5 space-y-1">
                  <div className="px-3 py-1.5 rounded text-sm text-gray-600 hover:bg-gray-50 cursor-pointer flex items-center">
                    <ChevronRight size={12} className="mr-1 text-gray-400" />
                    {t('faq.allCustomCategories')}
                  </div>
                  <div className="px-3 py-1.5 rounded text-sm text-gray-600 hover:bg-gray-50 cursor-pointer flex items-center">
                    <ChevronRight size={12} className="mr-1 text-gray-400" />
                    {t('faq.systemDefaultCategories')}
                  </div>
                  <button className="text-blue-600 text-sm hover:text-blue-700 mt-2 flex items-center">
                    <Plus size={12} className="mr-1" /> {t('faq.addCategory')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: FAQ List */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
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
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleOpenAdd}
                className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-full text-sm hover:bg-blue-50 transition-colors font-medium"
              >
                {t('faq.addFaq')}
              </button>
              <button className="px-4 py-1.5 border border-gray-300 text-gray-600 rounded-full text-sm hover:bg-gray-50 transition-colors flex items-center">
                {t('faq.batchOps')} <ChevronDown size={14} className="ml-1" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="relative">
                <select 
                  value={filterField}
                  onChange={(e) => setFilterField(e.target.value)}
                  className="appearance-none border border-gray-300 rounded-lg pl-3 pr-8 py-1.5 text-sm text-gray-600 bg-white focus:outline-none focus:border-blue-400"
                >
                  <option value="question">{t('faq.question')}</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              <div className="relative">
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('faq.searchPlaceholder')}
                  className="border border-gray-300 rounded-lg pl-3 pr-9 py-1.5 text-sm w-48 focus:outline-none focus:border-blue-400"
                />
                <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr className="text-left text-sm text-gray-500">
                  <th className="px-6 py-3 w-10">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="px-4 py-3 font-medium">{t('faq.standardQuestion')}</th>
                  <th className="px-4 py-3 font-medium w-44">{t('faq.lastModified')}</th>
                  <th className="px-4 py-3 font-medium w-24">
                    <div className="flex items-center relative">
                      {t('faq.status')}
                      <button 
                        onClick={() => setShowStatusFilter(!showStatusFilter)}
                        className="ml-1 text-gray-400 hover:text-gray-600"
                      >
                        <Filter size={12} />
                      </button>
                      {showStatusFilter && (
                        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-28">
                          {(['all', 'enabled', 'disabled'] as const).map(s => (
                            <button
                              key={s}
                              onClick={() => { setStatusFilter(s); setShowStatusFilter(false); }}
                              className={`w-full text-left px-3 py-1.5 text-xs hover:bg-blue-50 ${statusFilter === s ? 'text-blue-600 bg-blue-50' : 'text-gray-600'}`}
                            >
                              {s === 'all' ? (t('faq.status')) : s === 'enabled' ? t('faq.enabled') : t('faq.disabled')}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </th>
                  <th className="px-4 py-3 font-medium w-40 text-center">{t('faq.operations')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredFaqs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-20">
                      <div className="text-gray-400">
                        <HelpCircle size={40} className="mx-auto mb-3 text-gray-300" />
                        <p className="font-medium">{t('faq.noData')}</p>
                        <p className="text-sm mt-1">{t('faq.noDataHint')}</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredFaqs.map(faq => (
                    <tr key={faq.id} className="border-t border-gray-100 hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <input type="checkbox" className="rounded border-gray-300" />
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm text-gray-800 leading-relaxed">{faq.question}</p>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500">{faq.updatedAt}</td>
                      <td className="px-4 py-4">
                        <span className={`text-sm font-medium ${faq.isEnabled ? 'text-blue-600' : 'text-gray-400'}`}>
                          {faq.isEnabled ? t('faq.enabled') : t('faq.disabled')}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center space-x-3 text-sm">
                          <button 
                            onClick={() => handleOpenEdit(faq)}
                            className="text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            {t('faq.edit')}
                          </button>
                          <button 
                            onClick={() => handleDeleteFaq(faq.id)}
                            className="text-red-500 hover:text-red-600 hover:underline"
                          >
                            {t('faq.delete')}
                          </button>
                          <button 
                            onClick={() => handleToggleFaq(faq.id)}
                            className="text-gray-500 hover:text-gray-700 hover:underline"
                          >
                            {faq.isEnabled ? t('faq.disable') : t('faq.enable')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
            <span>{t('faq.total')} {filteredFaqs.length} {t('faq.items')}</span>
            <div className="flex items-center space-x-3">
              <div className="flex items-center">
                <span>50</span>
                <select className="ml-1 border-none text-sm text-gray-500 bg-transparent focus:outline-none">
                  <option>▾</option>
                </select>
                <span className="ml-1">{t('faq.perPage')}</span>
              </div>
              <div className="flex items-center space-x-1">
                <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center text-xs">⏮</button>
                <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center text-xs">◀</button>
                <input type="text" defaultValue="1" className="w-10 h-7 border border-gray-300 rounded text-center text-sm focus:outline-none focus:border-blue-400" />
                <span className="text-gray-400">/ 1{t('faq.page')}</span>
                <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center text-xs">▶</button>
                <button className="w-7 h-7 border border-gray-300 rounded text-gray-400 hover:bg-gray-50 flex items-center justify-center text-xs">⏭</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Online Test Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <div className="relative">
          <button className="w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
            <MessageCircle size={22} />
          </button>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-blue-600 whitespace-nowrap font-medium">
            {t('faq.onlineTest')}
          </span>
        </div>
      </div>

      {/* Add/Edit FAQ Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-[640px] max-h-[80vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">
                {editingFaq ? t('faq.editQuestion') : t('faq.addQuestion')}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              {/* Standard Question */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('faq.questionLabel')}</label>
                <input 
                  type="text"
                  value={modalForm.question}
                  onChange={(e) => setModalForm(prev => ({ ...prev, question: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  placeholder={t('faq.questionLabel')}
                />
              </div>

              {/* Standard Answer */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('faq.answerLabel')}</label>
                <textarea 
                  value={modalForm.answer}
                  onChange={(e) => setModalForm(prev => ({ ...prev, answer: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 min-h-[100px] resize-none"
                  placeholder={t('faq.answerLabel')}
                />
              </div>

              {/* Similar Questions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('faq.similarQuestions')}</label>
                <div className="space-y-2">
                  {modalForm.similarQuestions.map((q, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <input 
                        type="text"
                        value={q}
                        onChange={(e) => updateSimilarQuestion(i, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                        placeholder={`${t('faq.similarQuestions')} ${i + 1}`}
                      />
                      {modalForm.similarQuestions.length > 1 && (
                        <button 
                          onClick={() => removeSimilarQuestion(i)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={addSimilarQuestion}
                  className="text-blue-600 text-sm hover:text-blue-700 mt-2"
                >
                  {t('faq.addSimilar')}
                </button>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-5 py-2 border border-gray-300 text-gray-600 rounded-lg text-sm hover:bg-gray-100"
              >
                {t('faq.cancel')}
              </button>
              <button 
                onClick={handleSaveFaq}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {t('faq.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
