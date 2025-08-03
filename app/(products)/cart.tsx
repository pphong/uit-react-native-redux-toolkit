import Button from "@/components/Button";
import { Divider } from "@/components/Divider";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { updateQuantity, removeItem } from "@/store/cart/cartSlice";
import { BookItemProps, CartItem } from "@/store/cart/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import axios from "axios";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import InputSpinner from "react-native-input-spinner";

export default function CartScreen() {
  const [totalPrice, setTotalPrice] = useState(0);
  const [taxFee, setTaxFee] = useState(15);
  const [shipFee, setShipFee] = useState(10);

  const BASE_URL = "https://6874ee13dd06792b9c95e743.mockapi.io/api/v1";
  const serviceUrl = BASE_URL + "/books/";
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);

  const handleRemove = (item: CartItem) => {
    if (item) {
      dispatch(removeItem(item.itemInfo.id));
    }
  };

  const calc = () => {
    let total: number = 0;
    items.forEach((i) => (total += Number(i.itemInfo.price_of_book)));
    setTotalPrice(total);
  };

  const handleContinue = () => {
    
  };

  useEffect(() => {
    calc();
  }, [items]);

  const convertNumber = (num: number) => {
    return num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: true,
    });
  };

  const handleUpdateQuantity = (item: any, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id: item.id, quantity }));
    } else {
      handleRemove(item);
    }
  };

  const renderItem = ({ item }: any) => {
    const itemInfo = item.itemInfo;
    return (
      <>
        <View style={styles.cartItem}>
          <Image source={itemInfo.cover} style={styles.image} contentFit="cover" />
          <View style={styles.cartItemInfo}>
            <Text style={styles.name}>{itemInfo.name_book}</Text>
            <Text style={styles.price}>{itemInfo.price_of_book}</Text>
            <InputSpinner
              max={10}
              min={0}
              step={2}
              colorMax={"#f04048"}
              colorMin={"#cfcfcf"}
              value={1}
              onChange={(num: number) => handleUpdateQuantity(item, num)}
              skin={"clean"}
              style={styles.quantity}
              height={30}
            />
          </View>
          <TouchableOpacity
            style={styles.removeItem}
            onPress={() => handleRemove(item)}
          >
            <Text>Delete</Text>
            <IconSymbol size={20} name="trash" color={"red"} />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <>
      <View style={styles.container}>
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.itemInfo.id}
          numColumns={1}
          contentContainerStyle={styles.list}
        />

        <View style={styles.calcCart}>
          <Text>Items Price: ${convertNumber(totalPrice)}</Text>
          <Text>Taxes Price: ${taxFee}</Text>
          <Text>Shipping Fee: ${shipFee}</Text>
          <Divider></Divider>
          <Text>
            Order Total: ${convertNumber(totalPrice + taxFee + shipFee)}
          </Text>
        </View>

        <Button
          buttonTextStyle={styles.whiteText}
          customStyle={[styles.buttonCustom]}
          key={"continue"}
          onPress={handleContinue}
          label="Continue"
        ></Button>
      </View>
    </>
  );
}

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    gap: 7,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    margin: 6,
    width: cardWidth,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 50,
    height: 50,
  },
  name: {
    marginTop: 6,
    fontWeight: "500",
  },
  price: {
    color: "#333",
    fontSize: 16,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  cart: {
    backgroundColor: "black",
    width: 32,
    height: 32,
    padding: 6,
    position: "absolute",
    left: 6,
    borderWidth: 1,
    borderRadius: 50,
  },
  calcCart: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },
  cartItem: {
    flex: 1,
    flexDirection: "row",
    gap: 5,
    width: width - 48,
  },
  cartItemInfo: {
    flex: 1,
    flexDirection: "column",
    gap: 5,
  },
  removeItem: {
    display: "flex",
    flexDirection: "row",
    gap: 5,
    borderWidth: 1,
    borderColor: "red",
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 10,
    paddingRight: 10,
    alignSelf: "center",
    borderRadius: 50,
  },
  whiteText: {
    color: "white",
    fontWeight: 500,
  },
  buttonCustom: {
    borderRadius: 25,
    height: 40,
    width: "100%",
    paddingLeft: 15,
    paddingRight: 15,
    borderColor: "black",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
  },
  quantity: {
    width: (width - 48) / 6,
  },
});
