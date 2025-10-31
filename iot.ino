#include <WiFi.h>
#include <SocketIoClient.h>

const char* ssid = "YOUR_SSID";
const char* password = "YOUR_PASSWORD";
SocketIoClient socket;

const int ledPin = 4;

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  digitalWrite(ledPin, LOW);

  WiFi.begin(ssid, password);
  Serial.print("Connected to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");
  Serial.println(WiFi.localIP());

  socket.begin("127.0.0.1", 8000, "/");

  socket.on("connect", []() {
    Serial.println("Connected to Socket.IO server");
    socket.emit("register_esp32");
  });

  socket.on("led_on", []() {
    Serial.println("LED ON");
    digitalWrite(ledPin, HIGH);
  });

  socket.on("led_off", []() {
    Serial.println("LED OFF");
    digitalWrite(ledPin, LOW);
  });
}

void loop() {
  socket.loop();
}
