import round from "../assets/round.png";
import heart from "../assets/heart.png";
import oblong from "../assets/oblong.png";
import oval from "../assets/oval.png";
import diamond from "../assets/diamond.png";
import square from "../assets/square.png";

const faceTypes = [
  {
    id: "round",
    name: "Round Face",
    image: round,
    description: "Soft, curved edges with equal width and height."
  },
  {
    id: "heart",
    name: "Heart Face",
    image: heart,
    description: "Wide forehead, narrow chin, like an inverted triangle."
  },
  {
    id: "oblong",
    name: "Oblong Face",
    image: oblong,
    description: "Longer than wide, with straight cheek lines."
  },
  {
    id: "oval",
    name: "Oval Face",
    image: oval,
    description: "Balanced proportions, slightly narrower chin."
  },
  {
    id: "diamond",
    name: "Diamond Face",
    image: diamond,
    description: "Pointed chin and forehead with wide cheekbones."
  },
  {
    id: "square",
    name: "Square Face",
    image: square,
    description: "Strong jawline with equal forehead and jaw width."
  }
];
export const defaultFaceType = faceTypes[0];
export default faceTypes;
