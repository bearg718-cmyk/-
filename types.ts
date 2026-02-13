export interface ServiceItem {
  name: string;
  price: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  items: ServiceItem[];
}

export interface Specialist {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Course {
  title: string;
  price: string;
}
