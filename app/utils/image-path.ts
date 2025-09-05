const commonRoute = "../../assets/images";
const images: Record<string, any> = {
  moneyIn: require("../../assets/images/moneyIn.png"),
  moneyOut: require("../../assets/images/moneyOut.png"),
  avatar: require("../../assets/images/avatar.jpg"),
  home: require(`${commonRoute}/home.png`),
  add: require(`${commonRoute}/add.png`),
  profile: require(`${commonRoute}/profile.png`),
  pichart: require(`${commonRoute}/pie-chart.png`),
  transactionHistory: require(`${commonRoute}/transactionHistory.png`),
};

export const imageName = {
  pichart: "pichart",
};
export default images;
