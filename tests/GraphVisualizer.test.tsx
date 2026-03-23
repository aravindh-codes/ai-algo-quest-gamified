import { render } from "@testing-library/react";
import GraphVisualizer from "../src/components/GraphVisualizer";
import { sampleGraph } from "../src/app/sampleData";

test("renders graph svg", () => {
  const { container } = render(<GraphVisualizer graph={sampleGraph} />);
  const svg = container.querySelector("svg");
  expect(svg).toBeTruthy();
});
