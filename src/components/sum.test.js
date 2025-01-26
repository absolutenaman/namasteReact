import sum from "./sum";
describe("tests", () => {
  it("test sum", () => {
    const ans=sum(3,5);
    expect(ans).toBe(8);
  });
});
