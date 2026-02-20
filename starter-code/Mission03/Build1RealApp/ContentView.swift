import SwiftUI

struct Assignment: Identifiable {
    let id = UUID()
    var title: String
    var subject: String
}

struct ContentView: View {
    @State private var titleInput = ""
    @State private var subjectInput = ""
    @State private var assignments: [Assignment] = [
        Assignment(title: "ทำสรุปชีววิทยา", subject: "Biology")
    ]

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                TextField("ชื่องาน", text: $titleInput)
                    .textFieldStyle(.roundedBorder)
                TextField("วิชา", text: $subjectInput)
                    .textFieldStyle(.roundedBorder)

                Button("เพิ่มงาน") { addAssignment() }
                    .buttonStyle(.borderedProminent)

                List {
                    ForEach(assignments) { item in
                        VStack(alignment: .leading) {
                            Text(item.title).font(.headline)
                            Text(item.subject).foregroundStyle(.secondary)
                        }
                    }
                    .onDelete(perform: deleteAssignment)
                }
            }
            .padding()
            .navigationTitle("Mission 03")
        }
    }

    private func addAssignment() {
        let t = titleInput.trimmingCharacters(in: .whitespacesAndNewlines)
        let s = subjectInput.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !t.isEmpty, !s.isEmpty else { return }
        assignments.append(Assignment(title: t, subject: s))
        titleInput = ""
        subjectInput = ""
    }

    private func deleteAssignment(offsets: IndexSet) {
        assignments.remove(atOffsets: offsets)
    }
}

#Preview {
    ContentView()
}
