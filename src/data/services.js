export const repairServices = [
  { id: 'screen', title: 'Screen Replacement', description: 'Quick, reliable screen replacement with high-quality parts and thorough testing for optimal performance.', icon: 'Smartphone' },
  { id: 'battery', title: 'Battery Replacement', description: 'Compatible, high-quality batteries installed after a complete diagnostic check.', icon: 'BatteryCharging' },
  { id: 'button', title: 'Button Repair', description: 'Precise diagnostics and quality parts to restore every button to full functionality.', icon: 'ToggleRight' },
  { id: 'water', title: 'Water Damage Repair', description: 'Expert restoration using advanced diagnostic tools and specialized cleaning techniques.', icon: 'Droplets' },
  { id: 'data', title: 'Data Backup & Recovery', description: 'Secure backups and professional recovery to protect and restore what matters most.', icon: 'DatabaseBackup' },
  { id: 'diagnostic', title: 'Diagnostic Scan', description: 'Comprehensive hardware and software checks with clear reports and solutions.', icon: 'ScanSearch' },
  { id: 'charge-port', title: 'Charge Port Repair', description: 'Meticulous diagnostics and quality components for reliable, safe charging.', icon: 'PlugZap' },
  { id: 'display', title: 'Display Change', description: 'Professional display replacement with quality parts and full post-repair testing.', icon: 'MonitorSmartphone' },
  { id: 'case', title: 'Case Repair', description: 'Restore your device’s look and feel with quality materials and careful finishing.', icon: 'Wrench' },
]

export const salesServices = [
  { title: 'New Phones', description: 'The latest models from all top brands, with honest guidance to help you choose.', icon: 'Smartphone' },
  { title: 'Certified Pre-Owned', description: 'Quality-checked, certified pre-owned devices at great value.', icon: 'BadgeCheck' },
  { title: 'Accessories', description: 'Cases, chargers, earbuds and more to complete your setup.', icon: 'Headphones' },
]

export const customizationServices = [
  { title: 'Phone Skins', description: 'Custom skins to give your device a look that is uniquely yours.', icon: 'Sparkles' },
  { title: 'Engravings', description: 'Personal engraving services for a thoughtful, one-of-a-kind touch.', icon: 'PenTool' },
]

export const popularRepairs = [
  { title: 'Mobile Display', icon: 'Smartphone' },
  { title: 'Mobile Glass', icon: 'Layers' },
  { title: 'iPad Display', icon: 'Tablet' },
  { title: 'Battery Swap', icon: 'BatteryCharging' },
  { title: 'Charging Port', icon: 'PlugZap' },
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

export const brands = ['Apple', 'Samsung', 'Oppo', 'Vivo', 'Realme', 'Xiaomi', 'OnePlus', 'Motorola', 'Nokia', 'Nothing']

export const testimonials = [
  {
    name: 'Rajesh',
    quote: 'I recently had my iPhone screen replaced here. The staff were friendly and quick, my phone was fixed within an hour, and the follow-up call showed they genuinely care. Great pricing and a 90-day warranty.',
    initials: 'R',
    rating: 5,
  },
  {
    name: 'Janani',
    quote: 'My Samsung Galaxy needed a new battery. The team explained the process and costs clearly, finished the repair quickly, and my phone works like new. Exceptional customer service — highly recommend!',
    initials: 'J',
    rating: 5,
  },
]
