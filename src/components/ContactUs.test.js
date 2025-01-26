import { render } from "@testing-library/react";
import ContactUs from "./ContactUs";

it("should load ContactUs component",()=>{
    const container=render(<ContactUs/>);
    expect(container.getByRole("heading").innerHTML).toBe('Contact Us at 7310262695');
});