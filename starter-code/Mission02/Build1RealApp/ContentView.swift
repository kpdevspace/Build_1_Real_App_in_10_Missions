import SwiftUI

struct ContentView: View {
    @State private var taskInput: String = ""
    @State private var tasks: [String] = []

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                Text("Today Tasks: \(tasks.count)")
                    .font(.headline)

                HStack {
                    TextField("พิมพ์งานที่ต้องทำ", text: $taskInput)
                        .textFieldStyle(.roundedBorder)

                    Button("เพิ่ม") {
                        addTask()
                    }
                    .buttonStyle(.borderedProminent)
                }

                List(tasks, id: \.self) { task in
                    Text(task)
                }
            }
            .padding()
            .navigationTitle("Mission 02")
        }
    }

    private func addTask() {
        let trimmed = taskInput.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        tasks.append(trimmed)
        taskInput = ""
    }
}

#Preview {
    ContentView()
}
