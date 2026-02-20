import SwiftUI
import UserNotifications

struct ContentView: View {
    @State private var statusText = "ยังไม่ได้ขอสิทธิ์แจ้งเตือน"

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                Text(statusText)
                    .multilineTextAlignment(.center)

                Button("Request Permission") {
                    requestPermission()
                }
                .buttonStyle(.bordered)

                Button("Schedule 10-sec Reminder") {
                    scheduleReminder()
                }
                .buttonStyle(.borderedProminent)
            }
            .padding()
            .navigationTitle("Mission 09")
        }
    }

    private func requestPermission() {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
            DispatchQueue.main.async {
                statusText = granted ? "อนุญาตแจ้งเตือนแล้ว" : "ยังไม่อนุญาตแจ้งเตือน"
            }
        }
    }

    private func scheduleReminder() {
        let content = UNMutableNotificationContent()
        content.title = "Deadline Alert"
        content.body = "งานของคุณใกล้ถึงกำหนดส่งแล้ว"
        content.sound = .default

        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: 10, repeats: false)
        let request = UNNotificationRequest(identifier: UUID().uuidString, content: content, trigger: trigger)

        UNUserNotificationCenter.current().add(request)
        statusText = "ตั้งเตือนแล้ว อีก 10 วินาที"
    }
}

#Preview {
    ContentView()
}
