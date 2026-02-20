import SwiftUI
import Charts

struct KPIData: Identifiable {
    let id = UUID()
    let label: String
    let value: Int
}

struct ContentView: View {
    private let data: [KPIData] = [
        KPIData(label: "Todo", value: 4),
        KPIData(label: "Doing", value: 2),
        KPIData(label: "Done", value: 6)
    ]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    HStack(spacing: 12) {
                        kpiCard("All", value: 12, color: .blue)
                        kpiCard("Done", value: 6, color: .green)
                        kpiCard("Pending", value: 6, color: .orange)
                    }

                    Chart(data) { item in
                        BarMark(
                            x: .value("Status", item.label),
                            y: .value("Count", item.value)
                        )
                        .foregroundStyle(by: .value("Status", item.label))
                    }
                    .frame(height: 260)
                    .padding()
                    .background(.thinMaterial)
                    .cornerRadius(12)
                }
                .padding()
            }
            .navigationTitle("Dashboard")
        }
    }

    @ViewBuilder
    private func kpiCard(_ title: String, value: Int, color: Color) -> some View {
        VStack {
            Text(title)
                .font(.caption)
                .foregroundStyle(.secondary)
            Text("\(value)")
                .font(.title2.bold())
                .foregroundStyle(color)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(.thinMaterial)
        .cornerRadius(12)
    }
}

#Preview {
    ContentView()
}
