import SwiftUI
import SwiftData

@Model
final class Assignment {
    var title: String
    var createdAt: Date

    init(title: String, createdAt: Date = .now) {
        self.title = title
        self.createdAt = createdAt
    }
}

struct ContentView: View {
    @Environment(\.modelContext) private var context
    @Query(sort: \Assignment.createdAt, order: .reverse) private var assignments: [Assignment]

    @State private var input: String = ""

    var body: some View {
        NavigationStack {
            VStack {
                HStack {
                    TextField("Assignment title", text: $input)
                        .textFieldStyle(.roundedBorder)
                    Button("Add") { addAssignment() }
                        .buttonStyle(.borderedProminent)
                }

                List {
                    ForEach(assignments) { item in
                        Text(item.title)
                    }
                    .onDelete(perform: deleteAssignments)
                }
            }
            .padding()
            .navigationTitle("Mission 05")
        }
    }

    private func addAssignment() {
        let trimmed = input.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        context.insert(Assignment(title: trimmed))
        input = ""
    }

    private func deleteAssignments(offsets: IndexSet) {
        for index in offsets {
            context.delete(assignments[index])
        }
    }
}

#Preview {
    ContentView()
        .modelContainer(for: Assignment.self, inMemory: true)
}
