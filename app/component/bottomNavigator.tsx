// navigators/BottomTabNavigator.js
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Login from "../(auth)/login";
import Welcome from "../(auth)/welcome";
import HomeScreen from "./home-Screen/home-screen-parent";

const Tab = createBottomTabNavigator();

function BottomTabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="login" component={Login} />
      <Tab.Screen name="welcome" component={Welcome} />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
