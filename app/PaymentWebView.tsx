import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, View } from "react-native";
import WebView from "react-native-webview";

const PaymentWebView = () => {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const router = useRouter();

  if (!sessionId) {
    Alert.alert("Error", "Invalid session ID. Please try again.");
    router.push("/home");
    return null;
  }

  const paymentUrl = `https://charming-lolly-9aeab4.netlify.app/?sessionId=${sessionId}`;

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: paymentUrl }}
        originWhitelist={["*"]}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        onLoadStart={() => console.log("WebView loading started")}
        onLoadEnd={() => console.log("WebView loading finished")}
        onMessage={(event) => {
          const status = event.nativeEvent.data;
          console.log("WebView message:", status);
          if (status === "completed") {
            router.push({
              pathname: "/(tabs)/booking/successful",
              params: {
                closePath: "/class-summary",
              },
            });
          } else if (status === "error") {
            router.push({ pathname: "/(tabs)/booking/error-payment" });
          } else if (status === "cancelled") {
            router.push({ pathname: "/(tabs)/booking/cancel-payment" });
          } else {
            console.warn("Unexpected WebView message:", status);
          }
        }}
      />
    </View>
  );
};

export default PaymentWebView;
