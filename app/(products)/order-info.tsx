import Input from "@/components/Input";
import { loadUserInfo } from "@/utils/userStorage";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export interface UserInfo {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  username: string;
}

export default function OrderInfoScreen() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  const getOrderInfo = async () => {
    const user = await loadUserInfo();
    setUserInfo(user);
  };

  useEffect(() => {
    getOrderInfo();
  }, []);

  return (
    <>
      <View style={styles.loginScreen}>
        <View style={styles.viewflexCol}>
          <Text style={styles.siginTitle}>Order Information</Text>

          <View style={styles.container}>
            <Image
              source={
                userInfo?.image
                  ? { uri: userInfo?.image }
                  : require("@/assets/images/react-logo.png")
              }
              style={styles.avatar}
            />
          </View>

          <View style={styles.signinContent}>
            <Input
              customStyle={styles.inputCustom}
              inputAccessoryViewID="firstname"
              placeHolder="First Name"
              value={userInfo?.firstName}
            ></Input>
            <Input
              customStyle={styles.inputCustom}
              inputAccessoryViewID="lastname"
              placeHolder="Last Name"
              value={userInfo?.lastName}
            ></Input>
            <Input
              customStyle={styles.inputCustom}
              inputAccessoryViewID="username"
              placeHolder="E-mail"
              value={userInfo?.email}
            ></Input>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  viewflexCol: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  viewflexRow: {
    display: "flex",
    height: 50,
    flexDirection: "row",
    gap: 2,
  },
  viewflexColRev: {
    display: "flex",
    height: 200,
    flexDirection: "column-reverse",
  },
  viewflexRowRev: {
    display: "flex",
    height: 50,
    flexDirection: "row-reverse",
    gap: 2,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  gap10: {
    gap: 10,
  },
  gap20: {
    gap: 20,
  },
  gap25: {
    gap: 25,
  },
  box: {
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: "black",
    borderRadius: "8px",
    alignItems: "center",
    justifyContent: "center",
  },
  loginScreen: {
    backgroundColor: "black",
    height: "100%",
  },
  inputCustom: {
    borderRadius: "25px",
    height: 45,
    paddingLeft: 15,
    paddingRight: 15,
    color: "gray",
  },
  signinContent: {
    paddingLeft: 45,
    paddingRight: 45,
    paddingTop: 50,
    gap: 20,
  },
  siginTitle: {
    fontSize: 30,
    color: "#5C46CC",
    fontWeight: 700,
    paddingLeft: 30,
  },
  forgot: {
    fontSize: 16,
    color: "#007ad0",
    marginLeft: "auto",
  },
  loginPhone: {
    fontSize: 16,
    color: "#007ad0",
    paddingTop: 15,
    margin: "auto",
  },
  loginContent: {
    paddingTop: 40,
    paddingLeft: 65,
    paddingRight: 65,
  },
  buttonCustom: {
    borderRadius: 25,
    height: 40,
    width: "100%",
    paddingLeft: 15,
    paddingRight: 15,
    borderColor: "#5C46CC",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  whiteText: {
    color: "white",
  },
  blackText: {
    color: "black",
  },
  marginAuto: {
    margin: "auto",
  },
  marginTop30: {
    marginTop: "auto",
  },
  container: {
    alignSelf: "center",
    marginVertical: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#ddd",
  },
});
