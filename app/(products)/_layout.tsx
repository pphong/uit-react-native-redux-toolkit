import React from "react";

import { IconSymbol } from "@/components/ui/IconSymbol";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CartScreen from "./cart";
import Data2Screen from "./product-detail";
import Data1Screen from "./product-list";
import OrderInfoScreen from "./order-info";

export default function TabShopLayout() {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      initialRouteName="product-list"
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="product-list"
        options={{
          title: "Book list",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
        component={Data1Screen}
      />
      <Tab.Screen
        name="product-detail"
        options={{
          title: "Book detail",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
        component={Data2Screen}
      />
      <Tab.Screen
        name="cart"
        options={{
          title: "Cart detail",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
        component={CartScreen}
      />
      <Tab.Screen
        name="order-info"
        options={{
          title: "Cart detail",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
        component={OrderInfoScreen}
      />
    </Tab.Navigator>
  );
}
