import config from '../site.config.json' with { type: 'json' };

export const publicEmail = "hello@cirrusandhearth.example";
export const publicPhone: string = "+61 2 5550 3184";
export const serviceArea: string = "Canberra & Queanbeyan";

export const business = {
  name: config.name,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? 'tel:' + publicPhone.replace(/[^+0-9]/g, '') : '',
} as const;
