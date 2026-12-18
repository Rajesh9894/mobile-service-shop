export const repairServices = [
  {
    id: 'screen',
    title: 'Screen Replacement',
    description:
      'Quick, reliable screen replacement with high-quality parts and thorough testing for optimal performance.',
    image: '/eduford_img/service-1.jpg',
    icon: 'Smartphone',
  },
  {
    id: 'battery',
    title: 'Battery Replacement',
    description: 'Compatible, high-quality batteries installed after a complete diagnostic check.',
    image: '/eduford_img/service-2.jpg',
    icon: 'BatteryCharging',
  },
  {
    id: 'button',
    title: 'Button Repair',
    description: 'Precise diagnostics and quality parts to restore every button to full functionality.',
    image: '/eduford_img/service-3.jpg',
    icon: 'ToggleRight',
  },
  {
    id: 'water',
    title: 'Water Damage Repair',
    description: 'Expert restoration using advanced diagnostic tools and specialized cleaning techniques.',
    image: '/eduford_img/service-4.jpg',
    icon: 'Droplets',
  },
  {
    id: 'data',
    title: 'Data Backup & Recovery',
    description: 'Secure backups and professional recovery to protect and restore what matters most.',
    image: '/eduford_img/service-5.jpg',
    icon: 'DatabaseBackup',
  },
  {
    id: 'diagnostic',
    title: 'Diagnostic Scan',
    description: 'Comprehensive hardware and software checks with clear reports and solutions.',
    image: '/eduford_img/service-6.jpg',
    icon: 'ScanSearch',
  },
  {
    id: 'charge-port',
    title: 'Charge Port Repair',
    description: 'Meticulous diagnostics and quality components for reliable, safe charging.',
    image: '/eduford_img/service-7.jpg',
    icon: 'PlugZap',
  },
  {
    id: 'display',
    title: 'Display Change',
    description: 'Professional display replacement with quality parts and full post-repair testing.',
    image: '/eduford_img/service-8.jpg',
    icon: 'MonitorSmartphone',
  },
  {
    id: 'case',
    title: 'Case Repair',
    description: 'Restore your device’s look and feel with quality materials and careful finishing.',
    image: '/eduford_img/service-9.jpg',
    icon: 'Wrench',
  },
]

export const salesServices = [
  {
    title: 'New Phones',
    description: 'The latest models from all top brands, with honest guidance to help you choose.',
    image: '/assets/sales-1.jpg',
  },
  {
    title: 'Used Phones',
    description: 'Quality-checked, certified pre-owned devices at great value.',
    image: '/assets/sales-2.jpg',
  },
  {
    title: 'Accessories',
    description: 'Cases, chargers, earbuds and more to complete your setup.',
    image: '/assets/sales-3.jpg',
  },
]

export const customizationServices = [
  {
    title: 'Phone Skins',
    description: 'Custom skins to give your device a look that is uniquely yours.',
    image: '/assets/Customization-1.jpg',
  },
  {
    title: 'Engravings',
    description: 'Personal engraving services for a thoughtful, one-of-a-kind touch.',
    image: '/assets/Customization-2.jpg',
  },
]

export const popularRepairs = [
  { title: 'Mobile Display', image: '/img/service1.png' },
  { title: 'Mobile Glass', image: '/img/service2.png' },
  { title: 'iPad Display', image: '/img/service3.png' },
  { title: 'iPad Glass', image: '/img/service4.png' },
  { title: 'Charging Port', image: '/img/service5.png' },
]

export const appointmentServices = repairServices.map((service) => ({
  value: service.id,
  label: service.title,
}))

appointmentServices.push({ value: 'laptop-service', label: 'Laptop Service' }, { value: 'other', label: 'Something Else' })

export const timeSlots = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM',
  '5:00 PM - 6:00 PM',
]

export const deviceTypes = ['Smartphone', 'Tablet', 'Laptop', 'Other device']

export const brands = [
  { name: 'Apple', image: '/img/brand-1.png' },
  { name: 'Samsung', image: '/img/brand-2.png' },
  { name: 'Oppo', image: '/img/logo-oppo.png' },
  { name: 'Vivo', image: '/img/brand-4.png' },
  { name: 'Realme', image: '/img/brand-5.png' },
  { name: 'Xiaomi', image: '/img/brand-6.png' },
  { name: 'OnePlus', image: '/img/brand-7.png' },
]

export const testimonials = [
  {
    name: 'Rajesh',
    quote:
      'I recently had my iPhone screen replaced here. The staff were friendly and quick, my phone was fixed within an hour, and the follow-up call showed they genuinely care. Great pricing and a 90-day warranty.',
    image: '/img/user-1.png',
    rating: 5,
  },
  {
    name: 'Janani',
    quote:
      'My Samsung Galaxy needed a new battery. The team explained the process and costs clearly, finished the repair quickly, and my phone works like new. Exceptional customer service — highly recommend!',
    image: '/img/user-2.png',
    rating: 5,
  },
]
