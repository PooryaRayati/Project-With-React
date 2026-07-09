import '../App.css'

export default function Logo() {
    return(
        <div>
            <svg width="200" height="80" viewBox="0 0 512 200" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#3EC5FF" />
                                    <stop offset="40%" stopColor="#9B5CFF" />
                                    <stop offset="80%" stopColor="#FF6A9E" />
                                    <stop offset="100%" stopColor="#FFB347" />
                                </linearGradient>
                            </defs>

                            <text
                                x="256"
                                y="120"
                                textAnchor="middle"
                                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                                fontSize="72"
                                fontWeight="700"
                                fill="url(#textGradient)"
                                letterSpacing="3"
                            >
                                KALAino
                            </text>
                        </svg>
        </div>
    )
}

