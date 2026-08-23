import Svg, { Circle, Ellipse, Rect } from 'react-native-svg';

type Props = { size?: number };

// Clean, flat tomato mark used as the app's brand symbol — logo-scale, not
// the more illustrative pixel-art style used elsewhere in the app.
export function TomatoIcon({ size = 48 }: Props) {
    return (
        <Svg width={size} height={size} viewBox="0 0 100 100">
            <Ellipse cx="50" cy="24" rx="9" ry="8" fill="#22c55e" />
            <Ellipse cx="36" cy="28" rx="9" ry="8" fill="#22c55e" />
            <Ellipse cx="64" cy="28" rx="9" ry="8" fill="#22c55e" />
            <Ellipse cx="30" cy="36" rx="8" ry="7" fill="#16a34a" />
            <Ellipse cx="70" cy="36" rx="8" ry="7" fill="#16a34a" />
            <Rect x="45" y="16" width="10" height="14" rx="5" fill="#15803d" />

            <Circle cx="50" cy="60" r="34" fill="#ef4444" />
            <Ellipse cx="38" cy="48" rx="9" ry="7" fill="#fca5a5" />
        </Svg>
    );
}
