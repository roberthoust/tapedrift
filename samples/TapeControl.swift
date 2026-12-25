//
//  TapeControl.swift
//  Tapedrift
//
//  The tape in the player: two reels that turn with the music, the speed between them and
//  − / + at the sides. Tapping the tape opens all speed & pitch settings.
//

import SwiftUI

struct TapeControl: View {
    let rate: Float
    let pitchCents: Float
    /// Position in the song. The reels follow it, so they turn slower when the music does
    /// and spin along when seeking.
    let time: Double
    /// Free daily songs are used up: every part of the control leads to Pro.
    let locked: Bool
    let onStep: (Float) -> Void
    let onOpen: () -> Void

    private var isNormal: Bool { abs(rate - 1) < 0.001 && abs(pitchCents) < 0.5 }

    private var caption: String {
        if isNormal { return "Speed & pitch" }
        let name = rate < 0.999 ? "Slowed" : rate > 1.001 ? "Sped up" : "Pitch"
        return abs(pitchCents) < 0.5 ? name : name + String(format: " · %+.1f st", pitchCents / 100)
    }

    var body: some View {
        HStack(spacing: 6) {
            step("minus", "Slower", -0.05)

            Button(action: onOpen) {
                HStack(spacing: 12) {
                    Reel(time: time)
                    VStack(spacing: 1) {
                        HStack(spacing: 5) {
                            if locked { Image(systemName: "lock.fill").font(.caption2) }
                            Text(String(format: "%.2f×", rate))
                                .font(.headline.monospacedDigit())
                        }
                        .foregroundStyle(isNormal ? Color.appText : Color.appAccent)
                        Text(caption)
                            .font(.caption)
                            .foregroundStyle(Color.appTextSecondary)
                            .lineLimit(1)
                            .minimumScaleFactor(0.8)
                    }
                    .frame(maxWidth: .infinity)
                    Reel(time: time)
                }
                .padding(.horizontal, 10)
                .frame(minHeight: 48)
                .background(Color.appBackground, in: Capsule())
                .contentShape(Capsule())
            }
            .buttonStyle(.plain)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Speed and pitch")
            .accessibilityValue(String(format: "%.2f times", rate) + (isNormal ? "" : ", " + caption))
            .accessibilityHint(locked ? "Requires Tapedrift Pro" : "Opens all speed and pitch settings")
            .accessibilityAddTraits(.isButton)

            step("plus", "Faster", 0.05)
        }
        .padding(6)
        .background(Color.appSurface, in: Capsule())
    }

    private func step(_ symbol: String, _ label: String, _ amount: Float) -> some View {
        Button { onStep(amount) } label: {
            Image(systemName: symbol)
                .font(.body.weight(.semibold))
                .foregroundStyle(Color.appAccent)
                .frame(width: 44, height: 48)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(label)
    }
}

/// A cassette hub with six teeth.
private struct Reel: View {
    let time: Double
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        ZStack {
            Circle().strokeBorder(Color.appText.opacity(0.9), lineWidth: 5)
            ForEach(0..<6, id: \.self) { i in
                RoundedRectangle(cornerRadius: 1)
                    .fill(Color.appText.opacity(0.9))
                    .frame(width: 3, height: 5)
                    .offset(y: -8.5)
                    .rotationEffect(.degrees(Double(i) * 60))
            }
        }
        .frame(width: 32, height: 32)
        .rotationEffect(.degrees(reduceMotion ? 0 : time * 70))
        .animation(.linear(duration: 0.5), value: time)
        .accessibilityHidden(true)
    }
}
