import SwiftUI

struct ContentView: View {
    private let demoFeatures = [
        "Task manager",
        "Dashboard with chart",
        "Deadline reminder"
    ]

    var body: some View {
        NavigationStack {
            VStack(alignment: .leading, spacing: 14) {
                Text("Demo Day Checklist")
                    .font(.title2.bold())

                ForEach(demoFeatures, id: \.self) { feature in
                    Label(feature, systemImage: "checkmark.circle.fill")
                        .foregroundStyle(.green)
                }

                Divider().padding(.vertical, 8)

                Text("Pitch Template")
                    .font(.headline)
                Text("1) Problem\n2) Solution\n3) Key Features\n4) Future Improvements")
                    .foregroundStyle(.secondary)

                Spacer()
            }
            .padding()
            .navigationTitle("Mission 10")
        }
    }
}

#Preview {
    ContentView()
}
