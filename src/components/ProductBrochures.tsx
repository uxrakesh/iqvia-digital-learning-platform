import { useState } from 'react';
import { Search, Download, FileText, ChevronDown, Filter, X, ArrowLeft, AlertCircle } from 'lucide-react';
import { ChatbotAssistant } from './ChatbotAssistant';
import { ImageWithFallback } from './figma/ImageWithFallback';
import iqviaLogo from "figma:asset/a08378460a207b5fc0181f11861ac98a81119f16.png";
import surgeonConnectLogo from "figma:asset/d333e10ed7ba8502b692d93192bd617d8d950499.png";

interface ProductBrochuresProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome: () => void;
}

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  imageUrl: string;
  brochureSize: string;
  lastUpdated: string;
}

const products: Product[] = [
  {
    id: '1',
    name: 'FlexMotion™ Knee System',
    category: 'Knee Replacement',
    description: 'Advanced total knee arthroplasty system with innovative design for improved kinematics and patient comfort. Features anatomic construction for natural movement.',
    features: [
      'Anatomically designed for natural knee motion',
      'Multiple bearing options for customization',
      'Comprehensive sizing for optimal fit',
      'Durable materials for long-term performance',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1746842419455-fea88a8e7bec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbmVlJTIwcmVwbGFjZW1lbnQlMjBzdXJnZXJ5JTIwbWVkaWNhbHxlbnwxfHx8fDE3NzM3Mzg5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '4.2 MB',
    lastUpdated: 'March 2026',
  },
  {
    id: '2',
    name: 'ProFlex™ Hip System',
    category: 'Hip Replacement',
    description: 'Innovative femoral stem with advanced design for excellent primary stability and long-term fixation. Engineered for complex primary and revision procedures.',
    features: [
      'Advanced wedge design for immediate stability',
      'Specialized coating for bone integration',
      'Modular options for optimal positioning',
      'Proven durability and performance metrics',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1763198302745-57cb94135f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjByZXBsYWNlbWVudCUyMGltcGxhbnQlMjBtZWRpY2FsfGVufDF8fHx8MTc3MzczODk0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '3.8 MB',
    lastUpdated: 'February 2026',
  },
  {
    id: '3',
    name: 'SpineTech™ Cervical Disc',
    category: 'Spine Solutions',
    description: 'Next-generation cervical disc replacement for single and multi-level procedures. Preserves natural motion while addressing degenerative conditions.',
    features: [
      'Dynamic bearing design for natural motion',
      'Self-centering articulation mechanism',
      'Streamlined implant profile',
      'Enhanced clinical outcomes',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1727830968495-ea2798aaee35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGluZSUyMHN1cmdlcnklMjBtZWRpY2FsJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MzczODk0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '5.1 MB',
    lastUpdated: 'March 2026',
  },
  {
    id: '4',
    name: 'SurgiGuide™ Robotic Platform',
    category: 'Surgical Instruments',
    description: 'State-of-the-art robotic-assisted surgery platform for orthopedic procedures. Provides real-time surgical guidance and precision instrument placement.',
    features: [
      'Real-time intra-operative feedback',
      'High-precision positioning accuracy',
      'Compatible with multiple implant systems',
      'Streamlined surgical workflow',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1758206523789-e2af7f7b7e75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJnaWNhbCUyMGluc3RydW1lbnRzJTIwb3BlcmF0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NzM3Mzg5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '6.7 MB',
    lastUpdated: 'January 2026',
  },
  {
    id: '5',
    name: 'OrthoLock™ Plating System',
    category: 'Trauma & Extremities',
    description: 'Comprehensive plating system for upper and lower extremity fractures. Features anatomic plates and advanced locking screw technology.',
    features: [
      'Angular stable locking technology',
      'Anatomically contoured plate designs',
      'Multi-directional locking capability',
      'Complete coverage for long bone fractures',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1758206523766-7c5380ce2f47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcnRob3BlZGljJTIwdHJhdW1hJTIwc3VyZ2VyeXxlbnwxfHx8fDE3NzM3Mzg5NTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '4.9 MB',
    lastUpdated: 'February 2026',
  },
  {
    id: '6',
    name: 'FlexiAnchor™ Soft System',
    category: 'Sports Medicine',
    description: 'Advanced all-suture anchor system for rotator cuff and soft tissue repair. Ultra-low profile design minimizes bone disruption.',
    features: [
      'All-suture construction design',
      'Minimal bone footprint',
      'High tensile strength ratings',
      'Multiple configuration options',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1770653927355-2ba81c1522df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBtZWRpY2luZSUyMHJlaGFiaWxpdGF0aW9ufGVufDF8fHx8MTc3MzczODk1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    brochureSize: '3.3 MB',
    lastUpdated: 'March 2026',
  },
];

const categories = [
  'All Products',
  'Knee Replacement',
  'Hip Replacement',
  'Spine Solutions',
  'Surgical Instruments',
  'Trauma & Extremities',
  'Sports Medicine',
];

export function ProductBrochures({ onNavigateToProfile, onLogout, onNavigateToHome }: ProductBrochuresProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All Products' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDownload = (product: Product) => {
    // Simulate brochure download
    console.log(`Downloading brochure for: ${product.name}`);
    alert(`Downloading ${product.name} brochure (${product.brochureSize})`);
  };

  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{
        background: '#FFFFFF',
      }}
    >
      {/* Scrollable content - constrained to leave bottom 200px for chatbot */}
      <div className="flex-1 min-h-0 overflow-y-auto">
      {/* Header Section */}
      <div className="px-6 pt-8 pb-6">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <div className="flex flex-col-reverse md:flex-row justify-between items-end md:items-center gap-4 mb-6">
            {/* Demo Disclaimer */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg w-full md:w-auto shadow-sm">
                <AlertCircle className="w-4 h-4 text-[#0C7BC0] flex-shrink-0" />
                <p className="text-[14px] text-gray-600 font-medium" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
                  For Demo Purpose Only
                </p>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={onNavigateToHome}
              className="flex items-center gap-2 px-4 py-2 rounded-[12px] transition-all backdrop-blur-md"
              style={{
                background: 'rgba(12, 123, 192, 0.1)',
                border: '1px solid rgba(12, 123, 192, 0.3)',
                color: '#0C7BC0',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                minWidth: '160px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(12, 123, 192, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(12, 123, 192, 0.1)';
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal</span>
            </button>
          </div>

          <h1
            className="mb-3 mt-4"
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              fontSize: '24px',
              color: '#140B42',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
            }}
          >
            Product Brochures
          </h1>
          <p
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(14px, 2vw, 16px)',
              color: '#666666',
              lineHeight: '1.5',
              maxWidth: '700px',
            }}
          >
            Explore our comprehensive portfolio of orthopaedic and surgical solutions. Download detailed product brochures, technical specifications, and clinical data.
          </p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="px-6 pb-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="p-6 backdrop-blur-xl"
            style={{
              background: 'rgba(12, 123, 192, 0.05)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              borderRadius: '24px',
              border: '1px solid rgba(12, 123, 192, 0.15)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
            }}
          >
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-[#dddddd] rounded-[12px] pl-12 pr-4 py-3 text-[14px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0] placeholder:text-[#c1c1c1]"
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                  }}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#898989]" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#898989] hover:text-[#303030]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:w-auto px-6 py-3 rounded-[12px] flex items-center justify-center gap-2 transition-all"
                style={{
                  background: showFilters
                    ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                    : 'rgba(12, 123, 192, 0.1)',
                  border: '1px solid rgba(12, 123, 192, 0.3)',
                  color: showFilters ? '#FFFFFF' : '#0C7BC0',
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {/* Category Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-[#0C7BC0]/20">
                <p
                  className="mb-3"
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#140B42',
                  }}
                >
                  Product Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="px-4 py-2 rounded-[8px] transition-all"
                      style={{
                        background:
                          selectedCategory === category
                            ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                            : 'rgba(12, 123, 192, 0.1)',
                        border:
                          selectedCategory === category
                            ? '1px solid rgba(12, 123, 192, 0.5)'
                            : '1px solid rgba(12, 123, 192, 0.2)',
                        color: selectedCategory === category ? '#FFFFFF' : '#0C7BC0',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: selectedCategory === category ? 600 : 400,
                        fontSize: '13px',
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-6">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div
              className="p-12 text-center backdrop-blur-xl mb-8"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(40px) saturate(180%)',
                WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
              }}
            >
              <FileText className="w-16 h-16 text-[#0C7BC0]/30 mx-auto mb-4" />
              <p
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '18px',
                  color: '#140B42',
                }}
              >
                No products found
              </p>
              <p
                className="mt-2"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: '#666666',
                }}
              >
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 20px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)';
                  }}
                >
                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs backdrop-blur-md"
                      style={{
                        background: 'rgba(12, 123, 192, 0.9)',
                        color: '#FFFFFF',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                      }}
                    >
                      {product.category}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 700,
                        fontSize: '18px',
                        color: '#140B42',
                        lineHeight: '1.3',
                      }}
                    >
                      {product.name}
                    </h3>

                    <p
                      className="mb-4"
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 400,
                        fontSize: '13px',
                        color: '#666666',
                        lineHeight: '1.5',
                      }}
                    >
                      {product.description}
                    </p>

                    {/* Key Features */}
                    <div className="mb-4">
                      <p
                        className="mb-2"
                        style={{
                          fontFamily: 'Noto Sans, sans-serif',
                          fontWeight: 600,
                          fontSize: '12px',
                          color: '#0C7BC0',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        Key Features
                      </p>
                      <ul className="space-y-1.5">
                        {product.features.slice(0, 3).map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                              fontWeight: 400,
                              fontSize: '12px',
                              color: '#666666',
                              lineHeight: '1.4',
                            }}
                          >
                            <span className="text-[#78BE20] mt-0.5">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#eeeeee]">
                      <div>
                        <p
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontWeight: 400,
                            fontSize: '11px',
                            color: '#999999',
                          }}
                        >
                          Updated {product.lastUpdated}
                        </p>
                      </div>
                      <div>
                        <p
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: '11px',
                            color: '#666666',
                          }}
                        >
                          {product.brochureSize}
                        </p>
                      </div>
                    </div>

                    {/* Download Button */}
                    <button
                      onClick={() => handleDownload(product)}
                      className="w-full py-3 rounded-[12px] flex items-center justify-center gap-2 transition-all mt-auto"
                      style={{
                        background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 4px 12px rgba(12, 123, 192, 0.3)',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '14px',
                        color: '#FFFFFF',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(12, 123, 192, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(12, 123, 192, 0.3)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Brochure</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Reserved space for chatbot - 60px always empty at bottom */}
      <div className="h-[60px] shrink-0" aria-hidden />

      {/* AI Chatbot Assistant */}
      <ChatbotAssistant />
    </div>
  );
}