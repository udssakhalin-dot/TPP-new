import React, { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Check, Search } from 'lucide-react';
import { OKVED_DATA, OkvedNode } from '../lib/okved';
import { cn } from '../lib/utils';

interface OkvedSelectorProps {
  selectedCodes: string[];
  onChange: (codes: string[]) => void;
  maxSelections?: number;
}

export default function OkvedSelector({ selectedCodes, onChange, maxSelections = 5 }: OkvedSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  // Filter tree based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return OKVED_DATA;

    const query = searchQuery.toLowerCase();

    function filterNode(node: OkvedNode): OkvedNode | null {
      const matches = node.code.toLowerCase().includes(query) || node.name.toLowerCase().includes(query);
      
      if (node.children) {
        const filteredChildren = node.children
          .map(filterNode)
          .filter((child): child is OkvedNode => child !== null);
          
        if (filteredChildren.length > 0 || matches) {
          return { ...node, children: filteredChildren };
        }
      } else if (matches) {
        return node;
      }
      
      return null;
    }

    return OKVED_DATA.map(filterNode).filter((node): node is OkvedNode => node !== null);
  }, [searchQuery]);

  // Auto-expand nodes when searching
  useMemo(() => {
    if (searchQuery.trim()) {
      const newExpanded = new Set<string>();
      const expandAll = (nodes: OkvedNode[]) => {
        nodes.forEach(node => {
          if (node.children && node.children.length > 0) {
            newExpanded.add(node.code);
            expandAll(node.children);
          }
        });
      };
      expandAll(filteredData);
      setExpandedNodes(newExpanded);
    } else {
      setExpandedNodes(new Set());
    }
  }, [filteredData, searchQuery]);

  const toggleExpand = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(code)) {
      newExpanded.delete(code);
    } else {
      newExpanded.add(code);
    }
    setExpandedNodes(newExpanded);
  };

  const handleToggleSelect = (code: string) => {
    if (selectedCodes.includes(code)) {
      onChange(selectedCodes.filter(c => c !== code));
    } else {
      if (selectedCodes.length >= maxSelections) {
        // Optional: show a toast or alert here
        return;
      }
      onChange([...selectedCodes, code]);
    }
  };

  const renderNode = (node: OkvedNode, depth = 0) => {
    const isExpanded = expandedNodes.has(node.code);
    const isSelected = selectedCodes.includes(node.code);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.code} className="select-none">
        <div 
          className={cn(
            "flex items-start py-1.5 px-2 hover:bg-slate-50 rounded-md cursor-pointer group transition-colors",
            isSelected && "bg-indigo-50/50 hover:bg-indigo-50"
          )}
          style={{ paddingLeft: `${depth * 1.5 + 0.5}rem` }}
          onClick={() => handleToggleSelect(node.code)}
        >
          <div 
            className="w-5 h-5 flex-shrink-0 flex items-center justify-center mr-1"
            onClick={(e) => hasChildren ? toggleExpand(node.code, e) : undefined}
          >
            {hasChildren ? (
              isExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />
            ) : (
              <div className="w-1 h-1 rounded-full bg-slate-300" />
            )}
          </div>
          
          <div className="flex items-start gap-2 flex-1">
            <div className={cn(
              "w-4 h-4 rounded border flex items-center justify-center mt-0.5 flex-shrink-0 transition-colors",
              isSelected ? "bg-indigo-600 border-indigo-600" : "border-slate-300 bg-white group-hover:border-indigo-400"
            )}>
              {isSelected && <Check className="w-3 h-3 text-white" />}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-900 leading-tight">
                <span className="text-indigo-600 mr-1.5">{node.code}</span>
                {node.name}
              </span>
            </div>
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div className="mt-0.5">
            {node.children!.map(child => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col h-[400px]">
      <div className="p-3 border-b border-slate-200 bg-slate-50">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Поиск по коду или названию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="mt-2 flex justify-between items-center text-xs text-slate-500">
          <span>Выбрано: {selectedCodes.length} из {maxSelections}</span>
          {selectedCodes.length > 0 && (
            <button 
              onClick={() => onChange([])}
              className="text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              Очистить
            </button>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {filteredData.length > 0 ? (
          filteredData.map(node => renderNode(node))
        ) : (
          <div className="text-center py-8 text-slate-500 text-sm">
            По вашему запросу ничего не найдено
          </div>
        )}
      </div>
    </div>
  );
}
