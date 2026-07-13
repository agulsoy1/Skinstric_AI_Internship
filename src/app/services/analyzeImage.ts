import { submitImage } from "./submitImage"
import { SkinstricData } from "../context/SkinstricContext";

type setField = (
    field: keyof SkinstricData,
    value: SkinstricData[keyof SkinstricData]
) => void;

export default async function analyzeImage(
    image: string,
    setField: setField
) {

    const result = await submitImage(image);

    setField("analysis", result.data);
  
    return result
}