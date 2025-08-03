import { ImageSourcePropType } from "react-native";

export interface BookItemProps {
  id: string;
  createdAt: string; // ISO string format
  cover: ImageSourcePropType;
  price_of_book: string;
  email_of_seller: string;
  name_of_author: string;
  name_book: string;
  description: string;
}

export interface CartItem {
  itemInfo: BookItemProps;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}
