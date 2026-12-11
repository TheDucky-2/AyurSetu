export type Category = {
  name: string;
  image: string;
  description: string;
};

export type Destination = {
  name: string;
  region: string;
  image: string;
};

export type Centre = {
  id: string;
  name: string;
  city: string;
  state: string;
  services: string[];
  priceFrom?: number;
  images?: string[];
  sample: true;
  verified: false;
};
