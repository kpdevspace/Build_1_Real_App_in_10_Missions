import SwiftUI
import SwiftData

@main
struct Build1RealAppApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        .modelContainer(for: Assignment.self)
    }
}
