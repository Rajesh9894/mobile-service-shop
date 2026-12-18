export const business = {
  name: 'Selva Mobile',
  fullName: 'Selva Mobile Sales & Service',
  phone: '+91 72006 34255',
  phoneHref: 'https://wa.me/917200634255',
  email: 'selvasilambu87@gmail.com',
  address: 'No. 03, Rettanai Road, Kutteripattu, Tamil Nadu 604302',
  hours: 'Mon - Sat, 10:00 AM - 6:00 PM',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7800.780309381096!2d79.6000486405083!3d12.153819402365517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53467e42dedceb%3A0x806e495c30975acb!2sKutteripattu%2C%20Tamil%20Nadu%20604302!5e0!3m2!1sen!2sin!4v1718694386601!5m2!1sen!2sin',
  mapLink:
    'https://www.google.co.in/maps/place/Selva+Mobiles%26+Service/@12.1567767,79.6039419,17z/data=!3m1!4b1!4m6!3m5!1s0x3a53479db5175f2b:0x4e157aeca11efa57!8m2!3d12.1567767!4d79.6065168!16s%2Fg%2F11tbwf2wg0?entry=ttu',
  formAccessKey: '531c5521-83fb-4e67-8007-d234e763efc6',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Appointment', to: '/appointment' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const socialLinks = [
  { label: 'WhatsApp', href: business.phoneHref, icon: '/assets/icon-1.png' },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/donselva.donselva.1',
    icon: '/assets/icon-2.png',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/selva_mobile_03',
    icon: '/assets/icon-3.png',
  },
]

export const stats = [
  { value: '5+', label: 'Years of experience' },
  { value: '10k+', label: 'Devices repaired' },
  { value: '90', label: 'Day warranty' },
  { value: '4.9', label: 'Customer rating' },
]
