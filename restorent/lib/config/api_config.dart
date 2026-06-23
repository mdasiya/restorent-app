class ApiConfig {
  static const String baseUrl =
      "https://restorent-app-mw8h.onrender.com";

  static String get products => "$baseUrl/api/products";
  static String get cart => "$baseUrl/api/cart";
  static String get payment => "$baseUrl/api/payment/create-order";
  static String get orders => "$baseUrl/api/orders";

  static String imageUrl(String imageName) {
    imageName = imageName
        .replaceAll("http://172.22.19.21:5000/images/", "")
        .replaceAll("http://10.61.82.166:5000/images/", "");

    return "$baseUrl/images/$imageName";
  }
}