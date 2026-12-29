// Original drawn mark for the sample portrait. Hide it when the owner changes.
export default function Signature({ name }: { name: string }) {
  if (name !== 'Alex Morgan') return null;
  return (
    <svg className="signature" viewBox="0 0 367 142" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          strokeWidth="3.2"
          pathLength="1"
          d="M14 103C20 91 89 28 111 18C104 31 55 115 75 113C91 111 186 -13 146 16C118 36 74 110 112 87C119 83 142 65 132 66C120 66 111 93 127 86L158 66M144 65L161 85M143 87L176 58"
        />
        <path
          strokeWidth="2.7"
          pathLength="1"
          d="M9 84C47 67 98 62 131 57M169 68C192 42 235 9 229 21L180 108C175 119 254 32 258 39C259 42 237 79 238 81C244 81 272 64 277 60C286 53 269 57 266 67C262 78 278 66 283 62C296 52 300 53 305 53L296 64L315 56C319 54 317 64 322 62L354 47"
        />
        <path strokeWidth="2.5" pathLength="1" d="M95 129C152 109 274 87 341 79C323 85 243 103 214 112" />
      </g>
    </svg>
  );
}
