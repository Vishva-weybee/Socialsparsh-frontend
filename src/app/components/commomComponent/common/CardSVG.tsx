interface props {
  color: string;
  path: string;
  size?: number;
}

const CardSVG = ({ color, path, size }: props) => {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        width={size ? `${size}` : "35"}
        height={size ? `${size}` : "35"}
        viewBox="0,0,256,256"
        style={{ fill: "#000000" }}
      >
        <g
          fill={`${color}`}
          fillRule="nonzero"
          stroke="none"
          strokeWidth="1"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          strokeMiterlimit="10"
          strokeDasharray=""
          strokeDashoffset="0"
          fontFamily="none"
          fontWeight="none"
          fontSize="none"
          textAnchor="none"
          style={{ mixBlendMode: "normal" }}
        >
          <g transform={`scale(${"5.12,5.12"})`}>
            <path d={path}></path>
          </g>
        </g>
      </svg>
    </>
  );
};

export default CardSVG;
