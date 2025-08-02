import React, { useState, useCallback } from 'react';
import { 
  Code2, 
  Palette, 
  Layers, 
  Zap, 
  Download, 
  Share, 
  Save,
  Play,
  Eye,
  Settings
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { useToast } from './ui/use-toast';

interface DesignElement {
  id: string;
  type: 'button' | 'input' | 'card' | 'text' | 'image';
  x: number;
  y: number;
  width: number;
  height: number;
  properties: Record<string, any>;
}

interface VisualDesignStudioProps {
  onSave?: (design: DesignElement[]) => void;
  onExport?: (code: string) => void;
}

const VisualDesignStudio: React.FC<VisualDesignStudioProps> = ({
  onSave = () => {},
  onExport = () => {}
}) => {
  const [elements, setElements] = useState<DesignElement[]>([
    {
      id: '1',
      type: 'button',
      x: 100,
      y: 100,
      width: 120,
      height: 40,
      properties: {
        text: 'Click me',
        variant: 'primary',
        color: '#3b82f6'
      }
    },
    {
      id: '2', 
      type: 'card',
      x: 50,
      y: 200,
      width: 300,
      height: 200,
      properties: {
        title: 'Sample Card',
        content: 'This is a sample card component',
        shadow: true
      }
    }
  ]);
  
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [canvasScale, setCanvasScale] = useState([100]);
  const [activeTab, setActiveTab] = useState('design');
  
  const { toast } = useToast();

  const handleElementSelect = useCallback((elementId: string) => {
    setSelectedElement(elementId);
  }, []);

  const handleElementUpdate = useCallback((elementId: string, updates: Partial<DesignElement>) => {
    setElements(prev => prev.map(el => 
      el.id === elementId ? { ...el, ...updates } : el
    ));
  }, []);

  const addElement = useCallback((type: DesignElement['type']) => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type,
      x: 150,
      y: 150,
      width: type === 'button' ? 120 : type === 'input' ? 200 : 250,
      height: type === 'button' ? 40 : type === 'input' ? 36 : 150,
      properties: {
        ...(type === 'button' && { text: 'New Button', variant: 'primary' }),
        ...(type === 'input' && { placeholder: 'Enter text...', type: 'text' }),
        ...(type === 'card' && { title: 'New Card', content: 'Card content' }),
        ...(type === 'text' && { content: 'Sample text', fontSize: 16 }),
        ...(type === 'image' && { src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80', alt: 'Sample image' })
      }
    };
    
    setElements(prev => [...prev, newElement]);
    setSelectedElement(newElement.id);
    
    toast({
      title: "Element added",
      description: `${type} component added to canvas`,
    });
  }, [toast]);

  const generateCode = useCallback(() => {
    const componentCode = `import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';

export default function GeneratedComponent() {
  return (
    <div className="relative w-full h-full bg-white">
${elements.map(el => {
  switch (el.type) {
    case 'button':
      return `      <Button 
        className="absolute"
        style={{ left: ${el.x}px, top: ${el.y}px, width: ${el.width}px, height: ${el.height}px }}
        variant="${el.properties.variant || 'default'}"
      >
        ${el.properties.text || 'Button'}
      </Button>`;
    case 'card':
      return `      <Card 
        className="absolute"
        style={{ left: ${el.x}px, top: ${el.y}px, width: ${el.width}px, height: ${el.height}px }}
      >
        <CardHeader>
          <CardTitle>${el.properties.title || 'Card Title'}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>${el.properties.content || 'Card content'}</p>
        </CardContent>
      </Card>`;
    case 'input':
      return `      <Input 
        className="absolute"
        style={{ left: ${el.x}px, top: ${el.y}px, width: ${el.width}px, height: ${el.height}px }}
        placeholder="${el.properties.placeholder || 'Enter text...'}"
        type="${el.properties.type || 'text'}"
      />`;
    case 'text':
      return `      <div 
        className="absolute"
        style={{ left: ${el.x}px, top: ${el.y}px, fontSize: ${el.properties.fontSize || 16}px }}
      >
        ${el.properties.content || 'Text'}
      </div>`;
    case 'image':
      return `      <img 
        className="absolute object-cover"
        style={{ left: ${el.x}px, top: ${el.y}px, width: ${el.width}px, height: ${el.height}px }}
        src="${el.properties.src || ''}"
        alt="${el.properties.alt || 'Image'}"
      />`;
    default:
      return '';
  }
}).join('\n')}
    </div>
  );
}`;
    
    return componentCode;
  }, [elements]);

  const handleSave = useCallback(() => {
    onSave(elements);
    toast({
      title: "Design saved",
      description: "Your visual design has been saved successfully",
    });
  }, [elements, onSave, toast]);

  const handleExport = useCallback(() => {
    const code = generateCode();
    onExport(code);
    toast({
      title: "Code exported",
      description: "Component code has been generated and exported",
    });
  }, [generateCode, onExport, toast]);

  const selectedElementData = selectedElement ? elements.find(el => el.id === selectedElement) : null;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Visual Design Studio</h2>
              <p className="text-sm text-gray-600">Drag & drop component builder</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={handleSave}>
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button size="sm" variant="outline" onClick={handleExport}>
              <Code2 className="w-4 h-4 mr-1" />
              Export
            </Button>
            <Button size="sm" variant="outline">
              <Share className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <Button size="sm" variant="ghost" onClick={() => addElement('button')}>
              <Zap className="w-4 h-4 mr-1" />
              Button
            </Button>
            <Button size="sm" variant="ghost" onClick={() => addElement('input')}>
              <Code2 className="w-4 h-4 mr-1" />
              Input
            </Button>
            <Button size="sm" variant="ghost" onClick={() => addElement('card')}>
              <Layers className="w-4 h-4 mr-1" />
              Card
            </Button>
            <Button size="sm" variant="ghost" onClick={() => addElement('text')}>
              Text
            </Button>
            <Button size="sm" variant="ghost" onClick={() => addElement('image')}>
              Image
            </Button>
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-gray-600">Zoom:</span>
            <div className="w-24">
              <Slider
                value={canvasScale}
                onValueChange={setCanvasScale}
                min={50}
                max={200}
                step={10}
              />
            </div>
            <span className="text-sm text-gray-600">{canvasScale[0]}%</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="design">Design</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          {/* Design Tab */}
          <TabsContent value="design" className="flex-1 flex m-0">
            {/* Canvas */}
            <div className="flex-1 bg-white border-r border-gray-200 overflow-auto">
              <div 
                className="relative bg-gray-50 min-h-full"
                style={{ 
                  transform: `scale(${canvasScale[0] / 100})`,
                  transformOrigin: 'top left',
                  width: `${10000 / canvasScale[0]}%`,
                  height: `${10000 / canvasScale[0]}%`
                }}
              >
                {/* Grid */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                      linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                />
                
                {/* Elements */}
                {elements.map(element => (
                  <div
                    key={element.id}
                    className={`absolute cursor-pointer transition-all ${
                      selectedElement === element.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height
                    }}
                    onClick={() => handleElementSelect(element.id)}
                  >
                    {element.type === 'button' && (
                      <Button 
                        className="w-full h-full"
                        variant={element.properties.variant || 'default'}
                      >
                        {element.properties.text || 'Button'}
                      </Button>
                    )}
                    
                    {element.type === 'card' && (
                      <Card className="w-full h-full">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">
                            {element.properties.title || 'Card Title'}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-xs text-gray-600">
                            {element.properties.content || 'Card content'}
                          </p>
                        </CardContent>
                      </Card>
                    )}
                    
                    {element.type === 'input' && (
                      <input
                        className="w-full h-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder={element.properties.placeholder || 'Enter text...'}
                        type={element.properties.type || 'text'}
                      />
                    )}
                    
                    {element.type === 'text' && (
                      <div 
                        className="text-gray-900"
                        style={{ fontSize: element.properties.fontSize || 16 }}
                      >
                        {element.properties.content || 'Text'}
                      </div>
                    )}
                    
                    {element.type === 'image' && (
                      <img
                        className="w-full h-full object-cover rounded"
                        src={element.properties.src || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80'}
                        alt={element.properties.alt || 'Image'}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Properties Panel */}
            <div className="w-80 bg-white border-l border-gray-200 p-4">
              <h3 className="font-medium text-gray-900 mb-4">Properties</h3>
              
              {selectedElementData ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <Badge variant="outline">{selectedElementData.type}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        X
                      </label>
                      <input
                        type="number"
                        value={selectedElementData.x}
                        onChange={(e) => handleElementUpdate(selectedElementData.id, { x: parseInt(e.target.value) })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Y
                      </label>
                      <input
                        type="number"
                        value={selectedElementData.y}
                        onChange={(e) => handleElementUpdate(selectedElementData.id, { y: parseInt(e.target.value) })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Width
                      </label>
                      <input
                        type="number"
                        value={selectedElementData.width}
                        onChange={(e) => handleElementUpdate(selectedElementData.id, { width: parseInt(e.target.value) })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Height
                      </label>
                      <input
                        type="number"
                        value={selectedElementData.height}
                        onChange={(e) => handleElementUpdate(selectedElementData.id, { height: parseInt(e.target.value) })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                  </div>

                  {/* Type-specific properties */}
                  {selectedElementData.type === 'button' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Text
                      </label>
                      <input
                        type="text"
                        value={selectedElementData.properties.text || ''}
                        onChange={(e) => handleElementUpdate(selectedElementData.id, { 
                          properties: { ...selectedElementData.properties, text: e.target.value }
                        })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </div>
                  )}
                  
                  {selectedElementData.type === 'text' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Content
                        </label>
                        <textarea
                          value={selectedElementData.properties.content || ''}
                          onChange={(e) => handleElementUpdate(selectedElementData.id, { 
                            properties: { ...selectedElementData.properties, content: e.target.value }
                          })}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          rows={3}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Font Size
                        </label>
                        <input
                          type="number"
                          value={selectedElementData.properties.fontSize || 16}
                          onChange={(e) => handleElementUpdate(selectedElementData.id, { 
                            properties: { ...selectedElementData.properties, fontSize: parseInt(e.target.value) }
                          })}
                          className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Select an element to edit properties</p>
              )}
            </div>
          </TabsContent>

          {/* Code Tab */}
          <TabsContent value="code" className="flex-1 m-0">
            <div className="h-full bg-gray-900 text-green-400 p-4 overflow-auto font-mono text-sm">
              <pre>{generateCode()}</pre>
            </div>
          </TabsContent>

          {/* Preview Tab */}
          <TabsContent value="preview" className="flex-1 m-0">
            <div className="h-full bg-white p-8 overflow-auto">
              <div className="relative w-full h-full bg-white">
                {elements.map(element => (
                  <div
                    key={element.id}
                    className="absolute"
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height
                    }}
                  >
                    {element.type === 'button' && (
                      <Button 
                        className="w-full h-full"
                        variant={element.properties.variant || 'default'}
                      >
                        {element.properties.text || 'Button'}
                      </Button>
                    )}
                    
                    {element.type === 'card' && (
                      <Card className="w-full h-full">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">
                            {element.properties.title || 'Card Title'}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-xs text-gray-600">
                            {element.properties.content || 'Card content'}
                          </p>
                        </CardContent>
                      </Card>
                    )}
                    
                    {element.type === 'input' && (
                      <input
                        className="w-full h-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder={element.properties.placeholder || 'Enter text...'}
                        type={element.properties.type || 'text'}
                      />
                    )}
                    
                    {element.type === 'text' && (
                      <div 
                        className="text-gray-900"
                        style={{ fontSize: element.properties.fontSize || 16 }}
                      >
                        {element.properties.content || 'Text'}
                      </div>
                    )}
                    
                    {element.type === 'image' && (
                      <img
                        className="w-full h-full object-cover rounded"
                        src={element.properties.src || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80'}
                        alt={element.properties.alt || 'Image'}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VisualDesignStudio;