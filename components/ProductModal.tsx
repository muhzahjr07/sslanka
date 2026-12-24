import React, { useEffect, useState } from 'react';
import { Product } from '../types';
import { COMPANY } from '../constants';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant?: string, qty?: number) => void;
  formatCurrency: (amount: number) => string;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  formatCurrency,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants?.[0] ?? '');
    setQuantity(1);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const waInquiry = encodeURIComponent(
    `Hi Smart Solutions Lanka, I'd like to inquire about ${product.name} (${product.sku})${
      selectedVariant ? ` — Option: ${selectedVariant}` : ''
    } priced at ${formatCurrency(product.retailPrice)}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700">
              {product.category}
            </span>
            <span className="text-xs font-mono text-slate-400">SKU: {product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product preview"
            className="w-9 h-9 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="grid md:grid-cols-12 gap-6 p-6 overflow-y-auto">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="aspect-square rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center justify-center overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 flex items-center gap-2">
                <i className="fa-solid fa-shield-halved text-blue-600"></i>
                <span>{product.warranty ?? 'Genuine Warranty'}</span>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 flex items-center gap-2">
                <i className="fa-solid fa-truck-fast text-emerald-600"></i>
                <span>2–3 Day Delivery</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <h2 id="product-modal-title" className="text-2xl font-extrabold text-slate-900 leading-tight">
                  {product.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-blue-600">
                    {formatCurrency(product.retailPrice)}
                  </span>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    In Stock · Colombo
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Key Specifications
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-slate-700">
                      <i className="fa-solid fa-check text-blue-600 text-[10px]"></i>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.variants && product.variants.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Select Option
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedVariant === v
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-100 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-lg hover:bg-white flex items-center justify-center text-slate-700"
                  >
                    <i className="fa-solid fa-minus text-xs"></i>
                  </button>
                  <span className="w-10 text-center font-bold text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-9 h-9 rounded-lg hover:bg-white flex items-center justify-center text-slate-700"
                  >
                    <i className="fa-solid fa-plus text-xs"></i>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedVariant || undefined, quantity);
                    onClose();
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-5 rounded-xl font-bold text-sm shadow-lg shadow-blue-600/20 transition-colors flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-cart-plus"></i>
                  Add to Cart · {formatCurrency(product.retailPrice * quantity)}
                </button>
              </div>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${waInquiry}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-base text-emerald-600"></i>
                Ask Sales on WhatsApp about bulk / corporate pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
