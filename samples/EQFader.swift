//
//  EQFader.swift
//  Tapedrift
//
//  One vertical equalizer slider, −6 to +6 dB in half steps, filled from the middle.
//

import SwiftUI

struct EQFader: View {
    @Binding var gain: Float
    let frequency: Float

    private let range: ClosedRange<Float> = -6...6
    private let trackHeight: CGFloat = 190
    private let thumbHeight: CGFloat = 20

    private var frequencyText: String {
        frequency >= 1000 ? "\(Int(frequency / 1000))k" : "\(Int(frequency))"
    }

    private var gainText: String {
        gain.formatted(.number.precision(.fractionLength(0...1)).sign(strategy: .always(includingZero: false)))
    }

    var body: some View {
        VStack(spacing: 10) {
            Text(gainText)
                .font(.footnote.weight(.semibold).monospacedDigit())
                .foregroundStyle(gain == 0 ? Color.appTextSecondary : Color.appAccent)

            ZStack {
                Capsule().fill(Color.appRaised).frame(width: 5)
                Capsule().fill(Color.appAccent)
                    .frame(width: 5, height: abs(offset))
                    .offset(y: offset / 2)
                Rectangle().fill(Color.appTextSecondary.opacity(0.5)).frame(width: 18, height: 1)
                RoundedRectangle(cornerRadius: 5, style: .continuous)
                    .fill(Color.appText)
                    .frame(width: 32, height: thumbHeight)
                    .overlay(Rectangle().fill(Color.appBackground.opacity(0.6)).frame(width: 18, height: 1.5))
                    .offset(y: offset)
            }
            .frame(height: trackHeight)
            .frame(maxWidth: .infinity)
            .contentShape(Rectangle())
            .highPriorityGesture(
                DragGesture(minimumDistance: 0).onChanged { value in
                    let travel = trackHeight - thumbHeight
                    let fraction = 1 - (value.location.y - thumbHeight / 2) / travel
                    let raw = range.lowerBound + Float(fraction) * (range.upperBound - range.lowerBound)
                    set(raw)
                }
            )

            Text(frequencyText)
                .font(.footnote)
                .foregroundStyle(Color.appTextSecondary)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(Int(frequency)) hertz")
        .accessibilityValue("\(gainText) decibels")
        .accessibilityAdjustableAction { direction in
            switch direction {
            case .increment: set(gain + 0.5)
            case .decrement: set(gain - 0.5)
            @unknown default: break
            }
        }
    }

    /// Thumb position from the middle; up is negative.
    private var offset: CGFloat { -CGFloat(gain / range.upperBound) * (trackHeight - thumbHeight) / 2 }

    private func set(_ value: Float) {
        let stepped = (min(max(value, range.lowerBound), range.upperBound) * 2).rounded() / 2
        if stepped != gain { gain = stepped }
    }
}
