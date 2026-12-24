import { Product, Service, AmcPlan, Executive, Achievement } from './types';

export const COMPANY = {
  name: 'Smart Solutions Lanka (Pvt) Ltd.',
  shortName: 'Smart Solutions Lanka',
  tagline: 'Your Digital Advantage',
  founded: '2019',
  address: 'Maradana & Bambalapitiya, Colombo, Sri Lanka',
  hotline: '+94 117 202 404',
  whatsappDisplay: '+94 77 998 0801',
  whatsappNumber: '94779980801',
  email: 'info@smartsolutionslanka.lk',
  hours: 'Mon – Sat · 9:00 AM – 6:30 PM (24/7 AMC Support)',
};

export const PRODUCTS: Product[] = [
  // LAPTOPS
  {
    id: 'ssl-01',
    sku: 'SSL-11832',
    name: 'ASUS ExpertBook B1500CBA',
    category: 'Laptops',
    retailPrice: 398889,
    imageUrl: './products/p01-asus-expertbook-b1500cba-bq0144w-m00.jpg',
    description:
      'Enterprise-ready 12th Gen Intel Core business notebook engineered for Sri Lankan SMEs with dual-4K output, military-grade durability, carry bag, and wireless mouse.',
    specs: ['12th Gen Intel Core', 'Dual 4K Display Support', 'Enterprise Security & TPM', 'Includes Carry Bag & Mouse'],
    featured: true,
    warranty: '2-Year Local Warranty',
  },
  {
    id: 'ssl-02',
    sku: 'SSL-12061',
    name: 'HP ProBook 450 G10 Business',
    category: 'Laptops',
    retailPrice: 365000,
    imageUrl: './products/p02-hp-probook-450-g10.jpg',
    description:
      'Commercial-grade HP ProBook powered by 13th Gen Core i5, 16GB RAM, fingerprint security, backlit keyboard, and genuine Windows 11 Pro.',
    specs: ['Intel Core i5-1335U (13th Gen)', '16GB RAM · 256GB NVMe SSD', 'Windows 11 Pro · Fingerprint', '15.6" Display · Backlit KB'],
    featured: true,
    warranty: '1-Year Hardware + 2-Year Service',
  },
  {
    id: 'ssl-03',
    sku: 'SSL-11862',
    name: 'ASUS ROG Strix G513RC Gaming',
    category: 'Laptops',
    retailPrice: 360000,
    imageUrl: './products/p03-asus-rog-strix-g513rc-hn056-gaming.jpg',
    description:
      'High-refresh gaming and creative workstation featuring AMD Ryzen 7 6800H, NVIDIA RTX 3050 graphics, 1TB NVMe storage, and 144Hz FHD display.',
    specs: ['AMD Ryzen 7 6800H', 'NVIDIA RTX 3050 4GB', '1TB NVMe SSD · DDR5', '15.6" FHD 144Hz · RGB KB'],
    featured: true,
    warranty: '2-Year Agent Warranty',
  },
  {
    id: 'ssl-04',
    sku: 'SSL-11874',
    name: 'ASUS VivoBook 16 X1605Z',
    category: 'Laptops',
    retailPrice: 360000,
    imageUrl: './products/p04-asus-vivobook-x1605z.png',
    description:
      'Expansive 16-inch WUXGA productivity laptop powered by 12th Gen Intel Core processing for crisp spreadsheets, study, and everyday business workflows.',
    specs: ['12th Gen Intel Core', '16" WUXGA Anti-Glare', '8GB RAM · 256GB SSD', '180° Lay-Flat Hinge'],
    warranty: '2-Year Warranty',
  },
  {
    id: 'ssl-05',
    sku: 'SSL-11778',
    name: 'HP 15s-FQ5017NIA (Core i7)',
    category: 'Laptops',
    retailPrice: 357600,
    imageUrl: './products/p05-hp-15s-fq5017nia.png',
    description:
      'Thin and light 15.6" micro-edge productivity laptop with 12th Gen Intel Core i7-1255U and up to 7.5 hours of all-day mobility.',
    specs: ['Intel Core i7-1255U (12th Gen)', '8GB DDR4 RAM', '15.6" Micro-Edge Display', 'Up to 7h 45m Battery'],
    warranty: '1-Year Hardware + 2-Year Service',
  },
  {
    id: 'ssl-08',
    sku: 'SSL-11941',
    name: 'HP 15s-FQ5031 (Win 11 Home)',
    category: 'Laptops',
    retailPrice: 357600,
    imageUrl: './products/p08-hp-15s-fq-5031.png',
    description:
      'Sleek silver everyday business notebook with 12th Gen Intel Core i5, 512GB M.2 SSD, fingerprint reader, and genuine Windows 11 Home.',
    specs: ['Intel Core i5-1235U', '8GB DDR4 · 512GB M.2 SSD', 'Intel Iris Xe · Fingerprint', 'Genuine Windows 11 Home'],
    warranty: '1-Year Hardware + 2-Year Service',
  },
  {
    id: 'ssl-09',
    sku: 'SSL-11723',
    name: 'ASUS TUF Dash F15 FX517ZC',
    category: 'Laptops',
    retailPrice: 350000,
    imageUrl: './products/p09-asus-tuf-dash-f15-fx517zc-hn111.jpg',
    description:
      'Slim military-tough performance machine built for CAD, Revit, 3D rendering, and gaming with 10-core Intel Core i7-12650H and RTX 3050.',
    specs: ['Intel Core i7-12650H (10-Core)', 'NVIDIA RTX 3050 (75W TGP)', '15.6" FHD High-Refresh', 'MIL-STD-810H Chassis'],
    featured: true,
    warranty: '2-Year Warranty',
  },
  {
    id: 'ssl-10',
    sku: 'SSL-11883',
    name: 'MSI Cyborg 15 A13VE (RTX 4050)',
    category: 'Laptops',
    retailPrice: 349500,
    imageUrl: './products/p10-msi-cyborg-a13ve-gaming-laptop.jpg',
    description:
      'Next-gen 13th Gen Intel Core i7 & NVIDIA RTX 4050 6GB cyberpunk-styled performance laptop with 16GB RAM, 512GB SSD, and 144Hz IPS screen.',
    specs: ['Intel Core i7-13620H (13th Gen)', 'NVIDIA RTX 4050 6GB', '16GB RAM · 512GB NVMe SSD', '15.6" FHD 144Hz IPS · Win 11'],
    featured: true,
    warranty: '2-Year Agent Warranty',
  },
  {
    id: 'ssl-12',
    sku: 'SSL-12096',
    name: 'Lenovo IdeaPad Gaming 3',
    category: 'Laptops',
    retailPrice: 349000,
    imageUrl: './products/p12-lenovo-idea-pad-gaming-3.jpg',
    description:
      'Balanced gaming and engineering notebook combining AMD Ryzen 5 5500H, RTX 2050 4GB graphics, 512GB NVMe SSD, and Windows 11.',
    specs: ['AMD Ryzen 5 5500H (up to 4.5GHz)', 'NVIDIA RTX 2050 4GB', '8GB DDR4 · 512GB SSD', '15.6" FHD · Windows 11'],
    warranty: '2-Year Warranty',
  },

  // NETWORKING
  {
    id: 'ssl-13',
    sku: 'SSL-10312',
    name: 'Nexlink Cat6e UTP Cable Box (305M)',
    category: 'Networking',
    retailPrice: 22000,
    imageUrl: './products/p13-nexlink-cat6e-cable-box-305m-utp.png',
    description:
      'Structured cabling reel for office LAN deployments, CCTV backhaul, and enterprise floor wiring—available in pure copper and CCA grades.',
    specs: ['305 Meter Pull Box', 'Cat6e Gigabit Rated', '0.57mm Pure Copper / CCA Options', 'Structured LAN & PoE Ready'],
    variants: ['Copper Plated (CCA)', '100% Pure Copper (Orange)'],
    featured: true,
    warranty: 'Quality Tested Roll',
  },
  {
    id: 'ssl-14',
    sku: 'SSL-11279',
    name: 'CommScope 24-Port Cat6 Patch Panel',
    category: 'Networking',
    retailPrice: 11000,
    imageUrl: './products/p14-patch-panel-24-port-cat6-commscope.webp',
    description:
      'Enterprise 1U rack-mount 24-port Cat6 patch panel engineered for tidy, high-throughput server cabinets and structured IDF closets.',
    specs: ['24x Cat6 RJ45 Ports', '1U 19-Inch Rack Mount', 'T568A / T568B Color Coded', 'CommScope Enterprise Grade'],
    featured: true,
    warranty: '1-Year Warranty',
  },
  {
    id: 'ssl-15',
    sku: 'SSL-11276',
    name: 'Network Wire Tracker & Line Tracer',
    category: 'Networking',
    retailPrice: 6500,
    imageUrl: './products/p15-network-wire-tracker-tracer.webp',
    description:
      'Essential IT field technician tone generator and probe kit for tracing LAN, RJ45, and telephone cable runs through walls and patch bays.',
    specs: ['RJ45 & RJ11 Line Tracing', 'Continuity & Open/Short Test', 'Emitter + Receiver Probe Kit', 'Field-Ready Carry Case'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-16',
    sku: 'SSL-10881',
    name: 'USB-C to Gigabit Ethernet Adapter',
    category: 'Networking',
    retailPrice: 3500,
    imageUrl: './products/p16-type-c-to-lan-3-0-gigabit.webp',
    description:
      'High-speed USB 3.0 Type-C to 1000Mbps RJ45 LAN adapter delivering stable wired networking for ultrabooks, MacBooks, and tablets.',
    specs: ['10/100/1000 Mbps Gigabit', 'USB-C 3.0 Plug & Play', 'Compact Aluminum Housing', 'Windows / macOS / Linux'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-17',
    sku: 'SSL-10875',
    name: 'USB-C 3-Port Hub + Ethernet Adapter',
    category: 'Networking',
    retailPrice: 3000,
    imageUrl: './products/p17-type-c-to-usb-3-port-hub-and-lan-2-0.png',
    description:
      'All-in-one Type-C travel dock expanding a single laptop port into 3 USB ports plus a reliable wired RJ45 network port.',
    specs: ['3x USB Ports + 1x RJ45 LAN', 'USB-C Upstream', 'Driver-Free Setup', 'Compact Desk Footprint'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-18',
    sku: 'SSL-11386',
    name: '24V 1A Gigabit PoE Injector (RJ45)',
    category: 'Networking',
    retailPrice: 3000,
    imageUrl: './products/p18-poe-24v-1a-rj45-port.jpg',
    description:
      'Passive 24V 1A Power-over-Ethernet injector powering Ubiquiti/MikroTik wireless access points, CPE radios, and IP cameras over a single Cat6 cable.',
    specs: ['24V DC · 1A Output', 'Dual RJ45 LAN + PoE Ports', 'Surge & Short-Circuit Protection', 'Wall-Mountable'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-19',
    sku: 'SSL-10982',
    name: 'USB 3.0 to Gigabit LAN Adapter',
    category: 'Networking',
    retailPrice: 2750,
    imageUrl: './products/p19-usb-to-lan-3-0-gigabit.jpeg',
    description:
      'Reliable USB-A 3.0 to Gigabit Ethernet NIC replacement for desktops and laptops requiring low-latency wired office connectivity.',
    specs: ['1000Mbps Full-Duplex', 'USB 3.0 Type-A', 'LED Link Indicators', 'Plug & Play'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-20',
    sku: 'SSL-11030',
    name: 'USB KVM Switcher (2-Port / 4-Port)',
    category: 'Networking',
    retailPrice: 2500,
    imageUrl: './products/p20-usb-kvm-switch.webp',
    description:
      'Switch keyboard, mouse, printer, and USB peripherals seamlessly between multiple PCs or servers with a single tactile desk button.',
    specs: ['2-Port & 4-Port Editions', 'One-Touch LED Switching', 'Zero External Power Needed', 'Windows / macOS / Linux'],
    variants: ['2-Port Switch', '4-Port Switch'],
    warranty: '6-Month Warranty',
  },

  // STORAGE & MEMORY
  {
    id: 'ssl-43',
    sku: 'SSL-11958',
    name: 'Lexar ARES Gen4x4 NVMe SSD (7400MB/s)',
    category: 'Storage & Memory',
    retailPrice: 22500,
    imageUrl: './products/p43-lexar-ares-gen4x4-7400mb-s.webp',
    description:
      'Blazing-fast PCIe Gen4x4 M.2 NVMe solid-state drive delivering up to 7400MB/s sequential reads for workstation editing, PS5, and gaming rigs.',
    specs: ['Up to 7400MB/s Read Speed', 'PCIe Gen4x4 NVMe 2.0', 'M.2 2280 Form Factor', '1TB & 2TB Capacities'],
    variants: ['1TB', '2TB'],
    featured: true,
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-21',
    sku: 'SSL-11646',
    name: 'Seagate 1TB M.2 NVMe SSD',
    category: 'Storage & Memory',
    retailPrice: 20500,
    imageUrl: './products/p21-seagate-1tb-nvme.jpg',
    description:
      'Dependable 1TB Seagate NVMe internal upgrade designed to accelerate boot times, databases, and creative applications on laptops and desktops.',
    specs: ['1TB Capacity', 'M.2 2280 PCIe NVMe', 'Low Power Draw', 'Enterprise-Proven Reliability'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-22',
    sku: 'SSL-12084',
    name: 'Transcend ESD270C Portable SSD',
    category: 'Storage & Memory',
    retailPrice: 20000,
    imageUrl: './products/p22-transcend-portable-ssd-esd270c.jpg',
    description:
      'Credit-card-sized USB-C portable SSD built for rapid off-site backups, video projects, and field engineers needing shock-resistant storage.',
    specs: ['USB 3.1 Gen 2 Type-C', 'Up to 520MB/s Transfer', 'Ultra-Slim Pocket Body', 'USB-C & USB-A Cables Included'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-23',
    sku: 'SSL-11989',
    name: 'Lexar DDR4 3200MHz Memory',
    category: 'Storage & Memory',
    retailPrice: 16500,
    imageUrl: './products/p23-lexar-ddr4-3200.jpg',
    description:
      'High-compatibility DDR4 3200MHz RAM upgrade modules tested for smooth multitasking across business laptops and desktop workstations.',
    specs: ['3200MHz DDR4 Speed', '8GB & 16GB Modules', 'Low 1.2V Operation', 'Easy Plug-In Upgrade'],
    variants: ['8GB DDR4', '16GB DDR4'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-24',
    sku: 'SSL-11598',
    name: 'Crucial P3 500GB PCIe NVMe SSD',
    category: 'Storage & Memory',
    retailPrice: 13000,
    imageUrl: './products/p24-crucial-ssd-p3-500gb-nvme.webp',
    description:
      'Micron-engineered 500GB NVMe SSD offering up to 3500MB/s load speeds—our most popular cost-effective laptop performance upgrade.',
    specs: ['500GB Micron 3D NAND', 'Up to 3500MB/s Read', 'PCIe Gen3 M.2 2280', 'Ideal OS & App Drive'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-25',
    sku: 'SSL-11595',
    name: 'Crucial BX500 500GB 2.5" SATA SSD',
    category: 'Storage & Memory',
    retailPrice: 12500,
    imageUrl: './products/p25-crucial-ssd-bx500-500gb.jpg',
    description:
      'Drop-in 2.5-inch SATA SSD that breathes instant speed into legacy office desktops and notebooks without replacing the whole machine.',
    specs: ['500GB 2.5" SATA III', 'Up to 540MB/s Read', '300% Faster Than HDD', 'Cool & Silent Operation'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-26',
    sku: 'SSL-11984',
    name: 'SK Hynix DDR5 5600MHz RAM',
    category: 'Storage & Memory',
    retailPrice: 10500,
    imageUrl: './products/p26-hynix-ddr5-5600.webp',
    description:
      'Next-generation OEM-grade SK Hynix DDR5 5600MHz memory module built for 13th/14th Gen Intel and Ryzen 7000/8000 laptops.',
    specs: ['5600MHz DDR5 Speed', 'On-Die ECC Stability', 'OEM Factory Grade', '1.1V High Efficiency'],
    warranty: '2-Year Warranty',
  },
  {
    id: 'ssl-27',
    sku: 'SSL-11611',
    name: 'Lexar NM620 M.2 NVMe SSD',
    category: 'Storage & Memory',
    retailPrice: 9500,
    imageUrl: './products/p27-lexar-ssd-nm620-256gb-nvme.jpg',
    description:
      'High-value PCIe Gen3x4 NVMe drive with LDPC error correction, available in 256GB, 512GB, and 1TB options.',
    specs: ['Up to 3300MB/s Read', 'PCIe Gen3x4 NVMe 1.4', 'Shock & Vibration Resistant', '256GB / 512GB / 1TB'],
    variants: ['256GB', '512GB', '1TB'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-enc',
    sku: 'SSL-10910',
    name: 'USB 3.0 M.2 SSD Aluminum Enclosure',
    category: 'Storage & Memory',
    retailPrice: 4250,
    imageUrl: './products/ssd-enclosure.jpg',
    description:
      'Sleek portable aluminum enclosure turning spare M.2 NGFF SSDs into ultra-fast external backup drives.',
    specs: ['USB 3.0 High-Speed', 'Aluminum Heat Dissipation', 'M.2 SATA / NGFF Support', 'Plug & Play'],
    warranty: '6-Month Warranty',
  },

  // MONITORS & DISPLAYS
  {
    id: 'ssl-35',
    sku: 'SSL-11848',
    name: 'ViewSonic 19" LED Office Monitor',
    category: 'Monitors & Displays',
    retailPrice: 24500,
    imageUrl: './products/p35-19-viewsonic-monitor.png',
    description:
      'Crisp 19-inch (18.5" viewable) ViewSonic desktop monitor ideal for POS counters, CCTV desks, accounting stations, and compact offices.',
    specs: ['19" WXGA (1366×768)', 'Eco-Mode Low Power', 'VESA Wall Mountable', 'Flicker-Free Viewing'],
    featured: true,
    warranty: '3-Year Agent Warranty',
  },
  {
    id: 'ssl-42',
    sku: 'SSL-11670',
    name: '15.6" FHD 144Hz Slim Replacement Panel',
    category: 'Monitors & Displays',
    retailPrice: 22500,
    imageUrl: './products/p42-15-6-slim-40-pin-narrow-144hz.jpg',
    description:
      'Genuine 40-pin narrow-bezel 144Hz replacement LCD screen for gaming laptops—professional in-house installation available at our Colombo lab.',
    specs: ['15.6" Full HD 144Hz', '40-Pin eDP Narrow Bezel', 'Matte Anti-Glare Finish', 'Lab Installation Available'],
    warranty: '6-Month Replacement Warranty',
  },
  {
    id: 'ssl-36',
    sku: 'SSL-11661',
    name: '15.6" Full HD IPS 30-Pin Laptop Panel',
    category: 'Monitors & Displays',
    retailPrice: 15000,
    imageUrl: './products/p36-15-6-slim-30-pin-full-hd-ips-box-squ.jpg',
    description:
      'Crisp 1080p IPS replacement display panel for standard 15.6" business and student laptops with wide viewing angles.',
    specs: ['15.6" 1920×1080 IPS', '30-Pin Slim Connector', 'Grade-A Zero Dead Pixel', 'Same-Day Fitting Available'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-37',
    sku: 'SSL-11685',
    name: '14.0" Slim 30-Pin Narrow Laptop Panel',
    category: 'Monitors & Displays',
    retailPrice: 15000,
    imageUrl: './products/p37-14-0-slim-30-pin-narrow-box-square.jpeg',
    description:
      'Slim narrow-bezel 14-inch replacement display compatible with HP ProBook, Dell Latitude, and Lenovo ThinkPad ultrabooks.',
    specs: ['14.0" Slim Narrow Frame', '30-Pin eDP Connector', 'Grade-A Tested Panel', 'Technician Install Optional'],
    warranty: '6-Month Warranty',
  },

  // PERIPHERALS
  {
    id: 'ssl-29',
    sku: 'SSL-11853',
    name: 'Rapoo Wireless Keyboard & Mouse Combo',
    category: 'Peripherals',
    retailPrice: 3500,
    imageUrl: './products/p29-rapoo-keyboard-mouse.png',
    description:
      'Clutter-free 2.4GHz wireless desktop combo pairing a quiet full-size ergonomic keyboard with a 1000 DPI optical mouse.',
    specs: ['Reliable 2.4GHz Wireless', '1000 DPI Optical Mouse', 'Single Nano USB Receiver', 'Spill-Resistant Design'],
    warranty: '1-Year Warranty',
  },
  {
    id: 'ssl-30',
    sku: 'SSL-11079',
    name: 'Dell KB228 USB Wired Keyboard',
    category: 'Peripherals',
    retailPrice: 1800,
    imageUrl: './products/p30-usb-wired-keyboard-dell-kb228.jpg',
    description:
      'Durable everyday office keyboard built for high-volume typing across corporate workstations, schools, and billing counters.',
    specs: ['Full-Size QWERTY + Numpad', 'Quiet Tactile Keys', 'USB Plug & Play', 'Bulk Corporate Pricing'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-31',
    sku: 'SSL-11073',
    name: 'Compact USB Wired Mini Keyboard',
    category: 'Peripherals',
    retailPrice: 1650,
    imageUrl: './products/p31-usb-wired-mini-keyboard.webp',
    description:
      'Space-saving compact keyboard ideal for server racks, POS counters, and cramped desk environments.',
    specs: ['Compact Tenkeyless Footprint', 'USB Wired Connection', 'Lightweight & Portable', 'Plug & Play'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-32',
    sku: 'SSL-11067',
    name: 'HP HMF510A Wireless Optical Mouse',
    category: 'Peripherals',
    retailPrice: 1500,
    imageUrl: './products/p32-usb-wireless-mouse-hp-hmf510a-a-grad.png',
    description:
      'Smooth, contoured A-grade wireless optical mouse offering responsive tracking and comfortable all-day office ergonomics.',
    specs: ['2.4GHz Wireless Nano Dongle', 'High-Precision Optical Sensor', 'Ambidextrous Comfort', 'Auto Power-Save'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-33',
    sku: 'SSL-11064',
    name: 'Flexible Silicone Waterproof Keyboard',
    category: 'Peripherals',
    retailPrice: 1400,
    imageUrl: './products/p33-usb-wired-flexible-keyboard.jpg',
    description:
      'Roll-up dustproof and waterproof silicone USB keyboard built for workshops, clinics, and rugged field technician bags.',
    specs: ['100% Rollable Silicone', 'Waterproof & Dustproof', 'Silent Typing', 'Easy Wipe-Down Sanitation'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-34',
    sku: 'SSL-11124',
    name: 'Ergonomic Gel Wrist-Rest Mouse Pad',
    category: 'Peripherals',
    retailPrice: 1200,
    imageUrl: './products/p34-mouse-pad-gel-good-quality.jpg',
    description:
      'Cushioned ergonomic gel wrist support pad reducing wrist fatigue during long coding, design, and administrative sessions.',
    specs: ['Memory Gel Wrist Cushion', 'Non-Slip Rubber Base', 'Smooth Precision Cloth', 'Easy to Clean'],
    warranty: 'Quality Checked',
  },

  // POWER & ACCESSORIES
  {
    id: 'ssl-41',
    sku: 'SSL-12107',
    name: 'ASRock B560 Desktop Motherboard',
    category: 'Power & Accessories',
    retailPrice: 56000,
    imageUrl: './products/p41-asrock-560.png',
    description:
      'Reliable Intel LGA1200 desktop motherboard supporting 10th & 11th Gen Intel Core processors, PCIe 4.0 M.2 slots, and custom office/gaming builds.',
    specs: ['Intel B560 Chipset (LGA1200)', 'PCIe 4.0 M.2 NVMe Support', 'DDR4 Dual-Channel', 'Custom PC Builds Available'],
    warranty: '3-Year Warranty',
  },
  {
    id: 'ssl-38',
    sku: 'SSL-12026',
    name: 'DCP 650VA Intelligent Line-Interactive UPS',
    category: 'Power & Accessories',
    retailPrice: 9900,
    imageUrl: './products/p38-dcp-650va-ups.png',
    description:
      'CPU-controlled 650VA backup power and voltage regulator protecting Sri Lankan desktops, routers, and POS terminals against power cuts and surges.',
    specs: ['650VA Backup Power', 'Wide AVR Input (220V ±25%)', 'Over/Under-Voltage Protection', 'Ideal for PC, Router & POS'],
    featured: true,
    warranty: '1-Year Battery / 2-Year Unit',
  },
  {
    id: 'ssl-39',
    sku: 'SSL-11398',
    name: 'Epson 24V 2A POS Printer Power Adapter',
    category: 'Power & Accessories',
    retailPrice: 5000,
    imageUrl: './products/p39-epson-24v-2a-pos-printer-3-pin.jpg',
    description:
      'Heavy-duty 24V 2A 3-pin replacement power supply engineered for Epson and thermal receipt POS printers in retail and restaurants.',
    specs: ['24V DC · 2A Regulated', 'Standard 3-Pin POS Connector', 'Overload & Thermal Cutoff', 'In-Stock Immediate Dispatch'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-40',
    sku: 'SSL-11389',
    name: 'HP +22V Printer Power Adapter (Purple)',
    category: 'Power & Accessories',
    retailPrice: 3250,
    imageUrl: './products/p40-hp-22v-printer-purple-port.webp',
    description:
      'Replacement HP DeskJet/OfficeJet power module with purple connector tip for restoring home and office inkjet printers.',
    specs: ['+22V Regulated Output', 'HP Purple Tip Connector', 'Surge Protected', 'Power Cord Included'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-ext',
    sku: 'SSL-10415',
    name: 'HDMI Signal Extender Kit',
    category: 'Power & Accessories',
    retailPrice: 2000,
    imageUrl: './products/hdmi-extender.webp',
    description:
      'Extend crisp Full HD / 4K HDMI video signals cleanly across boardrooms, classrooms, and CCTV monitoring rooms.',
    specs: ['Long-Distance HDMI Run', 'Zero-Lag Signal Boost', 'Compact Metal Housing', 'Plug & Play'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-hub',
    sku: 'SSL-10840',
    name: 'Type-C 4-Port USB Expansion Hub',
    category: 'Power & Accessories',
    retailPrice: 1350,
    imageUrl: './products/usbc-hub.png',
    description:
      'Ultra-slim 4-port USB-C hub adding instant peripheral connectivity for modern ultrabooks and tablets.',
    specs: ['4x USB-A Ports', 'USB-C Upstream Connector', 'Slim Travel Profile', 'Plug & Play'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-lock',
    sku: 'SSL-10612',
    name: 'Heavy-Duty Security Laptop Cable Lock',
    category: 'Power & Accessories',
    retailPrice: 1150,
    imageUrl: './products/laptop-lock.jpg',
    description:
      'Braided steel Kensington-slot cable lock securing office, retail display, and co-working laptops against theft.',
    specs: ['Braided Steel Cable', 'Keyed Cylinder Lock (2 Keys)', 'Universal Security Slot', 'Ideal for Showrooms & Offices'],
    warranty: '6-Month Warranty',
  },
  {
    id: 'ssl-hdmi',
    sku: 'SSL-10167',
    name: '4K×2K High-Speed HDMI Cable (1.5M–30M)',
    category: 'Power & Accessories',
    retailPrice: 1100,
    imageUrl: './products/hdmi-4k.jpg',
    description:
      'Gold-plated 4K×2K HDMI cabling stocked in lengths from 1.5m workstation runs up to 30m conference projector installations.',
    specs: ['4K×2K UHD Bandwidth', 'Gold-Plated Connectors', 'Lengths: 1.5M to 30M', 'Shielded Anti-Interference'],
    variants: ['1.5M (LKR 1,100)', '3M (LKR 1,350)', '5M (LKR 1,850)', '10M', '15M', '30M'],
    warranty: 'Quality Tested',
  },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Annual Maintenance Contracts (AMC)',
    description:
      'Proactive preventive maintenance, SLA-backed helpdesk support, and rapid on-site engineering to keep your entire office running without downtime.',
    icon: 'fa-screwdriver-wrench',
    highlights: ['Scheduled Monthly Health Audits', 'Priority On-Site & Remote SLA', 'Asset & Warranty Lifecycle Tracking'],
  },
  {
    id: 's2',
    title: 'Enterprise Networking & Security',
    description:
      'Structured Cat6 cabling, Palo Alto / UniFi / MikroTik firewall deployments, site-to-site VPNs, VLAN segmentation, and endpoint protection.',
    icon: 'fa-shield-halved',
    highlights: ['Structured LAN & Rack Cabling', 'Enterprise Firewalls & VPNs', 'Wi-Fi Coverage & Monitoring'],
  },
  {
    id: 's3',
    title: 'Cloud & Server Operations',
    description:
      'Windows Server, Linux, Hyper-V, Synology NAS backups, Microsoft 365 & Google Workspace migrations, and AWS/Azure hybrid administration.',
    icon: 'fa-server',
    highlights: ['Windows Server & Active Directory', 'Microsoft 365 & Google Workspace', 'Automated NAS & Cloud Backups'],
  },
  {
    id: 's4',
    title: 'Hardware Procurement & Deployment',
    description:
      'Genuine agent-warranty laptops, desktops, monitors, POS systems, and UPS units—pre-configured, imaged, and delivered in 2–3 working days.',
    icon: 'fa-laptop',
    highlights: ['Bulk Corporate & SME Pricing', 'Pre-Configured Ready to Work', 'Islandwide 2–3 Day Delivery'],
  },
  {
    id: 's5',
    title: 'Data Recovery & Diagnostics',
    description:
      'Safe lab diagnostics and recovery for failed HDDs, NVMe SSDs, corrupted partitions, and RAID volumes with strict confidentiality.',
    icon: 'fa-database',
    highlights: ['HDD, SSD & Flash Recovery', 'Zero-Data-Leak Handling', 'Emergency Business Triage'],
  },
  {
    id: 's6',
    title: 'Component Repairs & Upgrades',
    description:
      'Same-day NVMe SSD and DDR4/DDR5 RAM upgrades, laptop IPS screen replacements, thermal repasting, and OS/software licensing.',
    icon: 'fa-bolt',
    highlights: ['In-House Colombo Repair Bench', 'Genuine OEM Replacement Panels', 'Licensed OS & Productivity Suites'],
  },
];

export const AMC_PLANS: AmcPlan[] = [
  {
    id: 'amc-sme',
    name: 'SME Essentials AMC',
    subtitle: 'For growing teams up to 20 workstations',
    sla: 'Same-Day Remote · Next-Business-Day On-Site',
    features: [
      'Quarterly preventive hardware & OS health checks',
      'Unlimited remote helpdesk & troubleshooting',
      'Antivirus, patch management & backup checks',
      'Preferential hardware & spare-parts pricing',
    ],
  },
  {
    id: 'amc-enterprise',
    name: 'Enterprise Managed ITOps',
    subtitle: 'Full outsourced IT department for multi-branch firms',
    badge: 'Most Popular',
    sla: '24/7 Monitoring · 4-Hour Priority On-Site',
    features: [
      'Dedicated Systems & Network Engineer coverage',
      'Firewall, VPN, Server, NAS & Cloud administration',
      'Microsoft 365 / Google Workspace & security ops',
      'Monthly executive IT health & asset reports',
    ],
  },
  {
    id: 'amc-project',
    name: 'Project & On-Demand',
    subtitle: 'Office setups, cabling, audits & urgent rescues',
    sla: 'Flexible Per-Project Scope',
    features: [
      'New office structured Cat6 cabling & Wi-Fi rollout',
      'Server / NAS installation & cloud migration',
      'Bulk workstation imaging & security hardening',
      'One-off IT infrastructure & security audits',
    ],
  },
];

export const TRUSTED_CLIENTS: string[] = [
  'Spillburg Holdings (Pvt) Ltd.',
  'The College of Surgeons of Sri Lanka',
  'The Manhattan Fish Market',
  'Nara Thai Cuisine',
  'MINIGOOD Sri Lanka',
  'Global Dining (Pvt) Ltd.',
  'Mahinda Vidyalaya',
  'Rigor Consulting (Pvt) Ltd.',
  'Transtrade International',
  'International Paint Center',
  'Ameera Enterprises',
  'Vertex (Pvt) Ltd.',
];

export const EXECUTIVES: Executive[] = [
  {
    name: 'Mr. Sadeek Jauffer',
    initials: 'SJ',
    role: 'Chief Executive Officer',
    experience: '20+ Years Experience',
    bio: 'Visionary executive steering Smart Solutions Lanka with two decades of enterprise technology leadership, vendor partnerships, and strategic client stewardship across Sri Lanka.',
  },
  {
    name: 'Mr. K.P. Sampath Perera',
    initials: 'SP',
    role: 'Financial Analyst',
    experience: '5+ Years Experience',
    bio: 'Driving financial governance, procurement optimization, and sustainable enterprise growth to ensure transparent, high-value commercial terms for our clients.',
  },
];

export const HISTORY: Achievement[] = [
  {
    year: '2019',
    title: 'Foundation in Colombo',
    description:
      'Established with a clear mission to deliver genuine IT hardware and dependable technical support for Sri Lankan businesses.',
  },
  {
    year: '2022',
    title: 'Enterprise AMC & Managed ITOps Expansion',
    description:
      'Scaled into full managed IT infrastructure, structured networking, cloud operations, and security support for multi-branch enterprises.',
  },
  {
    year: '2024',
    title: '640+ SKU Hardware Catalog & Digital Storefront',
    description:
      'Expanded direct hardware procurement across laptops, enterprise storage, networking, POS, and same-day component repairs.',
  },
  {
    year: '2026',
    title: 'Trusted Partner to Leading Sri Lankan Organizations',
    description:
      'Supporting 13+ flagship corporate, hospitality, medical, and educational clients islandwide with AI-assisted hardware advisory and rapid WhatsApp fulfillment.',
  },
];
