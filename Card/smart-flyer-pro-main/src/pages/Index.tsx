import { useState } from "react";
import { Search, Trash2, Edit, Instagram, MessageCircle, GripVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Mock Database - Brazilian Supermarket Products
const PRODUCTS_DB = [
  { id: 1, name: "Arroz Tipo 1", price: 4.99, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Arroz" },
  { id: 2, name: "Feijão Preto", price: 6.49, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Feijão" },
  { id: 3, name: "Óleo de Soja", price: 7.99, unit: "900ml", image: "https://placehold.co/200x200/e8e8e8/666?text=Óleo" },
  { id: 4, name: "Cerveja Lata", price: 2.49, unit: "350ml", image: "https://placehold.co/200x200/e8e8e8/666?text=Cerveja" },
  { id: 5, name: "Açúcar Cristal", price: 3.99, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Açúcar" },
  { id: 6, name: "Café Torrado", price: 12.99, unit: "500g", image: "https://placehold.co/200x200/e8e8e8/666?text=Café" },
  { id: 7, name: "Leite Integral", price: 4.49, unit: "1L", image: "https://placehold.co/200x200/e8e8e8/666?text=Leite" },
  { id: 8, name: "Macarrão Espaguete", price: 3.29, unit: "500g", image: "https://placehold.co/200x200/e8e8e8/666?text=Macarrão" },
  { id: 9, name: "Farinha de Trigo", price: 4.79, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Farinha" },
  { id: 10, name: "Sal Refinado", price: 1.99, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Sal" },
  { id: 11, name: "Refrigerante 2L", price: 5.99, unit: "2L", image: "https://placehold.co/200x200/e8e8e8/666?text=Refri" },
  { id: 12, name: "Sabão em Pó", price: 8.99, unit: "1kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Sabão" },
  { id: 13, name: "Papel Higiênico", price: 15.99, unit: "12un", image: "https://placehold.co/200x200/e8e8e8/666?text=Papel" },
  { id: 14, name: "Frango Congelado", price: 8.99, unit: "kg", image: "https://placehold.co/200x200/e8e8e8/666?text=Frango" },
  { id: 15, name: "Ovos Brancos", price: 12.99, unit: "dz", image: "https://placehold.co/200x200/e8e8e8/666?text=Ovos" },
];

interface SelectedProduct {
  id: number;
  name: string;
  price: number;
  unit: string;
  image: string;
}

interface Config {
  whatsapp: string;
  instagram: string;
  theme: string;
}

// Smart Grid Logic - The Heart of the System
const getSmartGridClass = (totalItems: number, index: number): string => {
  if (totalItems === 1) {
    return "col-span-12 row-span-6";
  } else if (totalItems === 2) {
    return "col-span-12 row-span-3";
  } else if (totalItems === 3) {
    if (index === 0) return "col-span-12 row-span-3";
    return "col-span-6 row-span-3";
  } else if (totalItems === 4) {
    return "col-span-6 row-span-3";
  } else if (totalItems === 5) {
    if (index === 0) return "col-span-12 row-span-2";
    return "col-span-6 row-span-2";
  } else {
    return "col-span-4 row-span-2";
  }
};

const getTextSizeClass = (totalItems: number): string => {
  if (totalItems === 1) return "text-5xl";
  if (totalItems <= 4) return "text-3xl";
  return "text-xl";
};

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [editingProduct, setEditingProduct] = useState<SelectedProduct | null>(null);
  const [config, setConfig] = useState<Config>({
    whatsapp: "(11) 9999-9999",
    instagram: "@meumercado",
    theme: "red",
  });

  const filteredProducts = PRODUCTS_DB.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addProduct = (product: typeof PRODUCTS_DB[0]) => {
    if (selectedProducts.find((p) => p.id === product.id)) return;
    setSelectedProducts([...selectedProducts, { ...product }]);
  };

  const removeProduct = (id: number) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== id));
    if (editingProduct?.id === id) setEditingProduct(null);
  };

  const updateProduct = (id: number, updates: Partial<SelectedProduct>) => {
    setSelectedProducts(
      selectedProducts.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    if (editingProduct?.id === id) {
      setEditingProduct({ ...editingProduct, ...updates });
    }
  };

  const getThemeColor = () => {
    switch (config.theme) {
      case "red":
        return "bg-retail-red";
      case "blue":
        return "bg-retail-navy";
      case "green":
        return "bg-retail-green";
      default:
        return "bg-retail-red";
    }
  };

  const getThemeTitle = () => {
    switch (config.theme) {
      case "red":
        return "OFERTAS DO DIA";
      case "blue":
        return "FIM DE SEMANA";
      case "green":
        return "SACOLÃO";
      default:
        return "OFERTAS DO DIA";
    }
  };

  const getRandomRotation = () => {
    return Math.random() * 4 - 2; // -2 to 2 degrees
  };

  return (
    <div className="flex h-screen bg-muted">
      {/* Sidebar */}
      <div className="w-96 bg-card border-r border-border flex flex-col overflow-hidden">
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-black text-primary mb-2">SmartFlyer</h1>
          <p className="text-sm text-muted-foreground">Encartes Profissionais em Segundos</p>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="mt-3 max-h-48 overflow-y-auto space-y-1">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addProduct(product)}
                className="w-full text-left px-3 py-2 text-sm hover:bg-muted rounded-md transition-colors"
              >
                {product.name} - R$ {product.price.toFixed(2)}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Products */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="font-bold mb-3">Produtos Selecionados ({selectedProducts.length})</h3>
          <div className="space-y-2">
            {selectedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-2 p-2 bg-muted rounded-md hover:bg-muted/80 transition-colors"
              >
                <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-10 h-10 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    R$ {product.price.toFixed(2)} / {product.unit}
                  </p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setEditingProduct(product)}
                  className="h-8 w-8"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeProduct(product.id)}
                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Editor Panel */}
        {editingProduct && (
          <div className="p-4 border-t border-border bg-card">
            <h3 className="font-bold mb-3">Editar Produto</h3>
            <div className="space-y-3">
              <div>
                <Label htmlFor="edit-name" className="text-xs">Nome</Label>
                <Input
                  id="edit-name"
                  value={editingProduct.name}
                  onChange={(e) =>
                    updateProduct(editingProduct.id, { name: e.target.value })
                  }
                  className="h-8 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="edit-price" className="text-xs">Preço</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    step="0.01"
                    value={editingProduct.price}
                    onChange={(e) =>
                      updateProduct(editingProduct.id, {
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="h-8 text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-unit" className="text-xs">Unidade</Label>
                  <Input
                    id="edit-unit"
                    value={editingProduct.unit}
                    onChange={(e) =>
                      updateProduct(editingProduct.id, { unit: e.target.value })
                    }
                    className="h-8 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Config */}
        <div className="p-4 border-t border-border bg-card">
          <h3 className="font-bold mb-3 text-sm">Configurações</h3>
          <div className="space-y-2">
            <div>
              <Label htmlFor="whatsapp" className="text-xs">WhatsApp</Label>
              <Input
                id="whatsapp"
                value={config.whatsapp}
                onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="instagram" className="text-xs">Instagram</Label>
              <Input
                id="instagram"
                value={config.instagram}
                onChange={(e) => setConfig({ ...config, instagram: e.target.value })}
                className="h-8 text-sm"
              />
            </div>
            <div>
              <Label htmlFor="theme" className="text-xs">Tema do Cabeçalho</Label>
              <Select value={config.theme} onValueChange={(v) => setConfig({ ...config, theme: v })}>
                <SelectTrigger className="h-8 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="red">🔴 Ofertas do Dia (Vermelho)</SelectItem>
                  <SelectItem value="blue">🔵 Fim de Semana (Azul)</SelectItem>
                  <SelectItem value="green">🟢 Sacolão (Verde)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Canvas */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-muted/50 to-background">
        <div className="relative">
          {/* Phone Frame - Exact 9:16 ratio */}
          <div className="bg-gray-900 rounded-[3rem] p-4 shadow-2xl">
            <div className="bg-white rounded-[2.5rem] overflow-hidden w-[400px] h-[711px] relative">
              {/* Header */}
              <div className={`retail-header ${getThemeColor()} p-5 text-center text-white`}>
                <h2 className="text-3xl font-black uppercase tracking-wider">
                  {getThemeTitle()}
                </h2>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-12 auto-rows-fr gap-2 p-2 h-[calc(100%-140px)]">
                {selectedProducts.map((product, index) => {
                  const gridClass = getSmartGridClass(selectedProducts.length, index);
                  const textSize = getTextSizeClass(selectedProducts.length);
                  const rotation = getRandomRotation();

                  return (
                    <div
                      key={product.id}
                      onClick={() => setEditingProduct(product)}
                      className={`product-card ${gridClass} rounded-lg overflow-hidden relative flex flex-col cursor-pointer group`}
                    >
                      {/* Image Container with Padding */}
                      <div className="flex-1 flex items-center justify-center p-3 bg-white">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-w-full max-h-full object-contain drop-shadow-md"
                        />
                      </div>
                      
                      {/* Product Info */}
                      <div className="p-2 text-center bg-white border-t-2 border-muted">
                        <h3 className="font-black text-xs leading-tight mb-1 line-clamp-2 uppercase text-foreground">
                          {product.name}
                        </h3>
                        <p className="text-[10px] text-muted-foreground font-bold">{product.unit}</p>
                      </div>
                      
                      {/* Aggressive Price Tag */}
                      <div
                        className="price-tag absolute top-2 right-2 px-4 py-2 rounded-lg transform shadow-2xl"
                        style={{ 
                          minWidth: "70px",
                          rotate: `${rotation}deg`
                        }}
                      >
                        <div className="text-center">
                          <div className="text-[11px] leading-none font-black">R$</div>
                          <div className={`${textSize} leading-none`}>
                            {product.price.toFixed(2).replace(".", ",")}
                          </div>
                        </div>
                      </div>

                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                  );
                })}

                {selectedProducts.length === 0 && (
                  <div className="col-span-12 row-span-6 flex flex-col items-center justify-center text-muted-foreground">
                    <div className="text-center space-y-2">
                      <div className="text-6xl">🛒</div>
                      <p className="text-lg font-bold">
                        Selecione produtos<br />para criar seu encarte
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className={`absolute bottom-0 left-0 right-0 ${getThemeColor()} text-white p-4 flex items-center justify-around shadow-lg`}>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm font-black">{config.whatsapp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Instagram className="h-5 w-5" />
                  <span className="text-sm font-black">{config.instagram}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Dialog open={!!editingProduct} onOpenChange={(open) => !open && setEditingProduct(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-black text-primary">Editar Produto</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <img
                  src={editingProduct.image}
                  alt={editingProduct.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <p className="font-bold">{editingProduct.name}</p>
                  <p className="text-sm text-muted-foreground">ID: {editingProduct.id}</p>
                </div>
              </div>
              
              <div>
                <Label htmlFor="modal-name" className="font-bold">Nome do Produto</Label>
                <Input
                  id="modal-name"
                  value={editingProduct.name}
                  onChange={(e) =>
                    updateProduct(editingProduct.id, { name: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="modal-price" className="font-bold">Preço (R$)</Label>
                  <Input
                    id="modal-price"
                    type="number"
                    step="0.01"
                    value={editingProduct.price}
                    onChange={(e) =>
                      updateProduct(editingProduct.id, {
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="modal-unit" className="font-bold">Unidade</Label>
                  <Input
                    id="modal-unit"
                    value={editingProduct.unit}
                    onChange={(e) =>
                      updateProduct(editingProduct.id, { unit: e.target.value })
                    }
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setEditingProduct(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 font-black"
                >
                  Salvar Alterações
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
