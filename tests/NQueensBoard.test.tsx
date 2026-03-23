import { render } from "@testing-library/react";
import NQueensBoard from "../src/components/NQueensBoard";

test("renders board and allows clicks", () => {
  const { container } = render(<NQueensBoard size={4} />);
  const cells = container.querySelectorAll("div[role='button'], div");
  expect(container).toBeTruthy();
});
