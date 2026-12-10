import { render,screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Contact from "../Contact";

describe("contact us page testcases",()=>{
    test("testing wheather the conact header is loaded",()=>{
    render(<Contact/>);

    const heading = screen.getByRole("heading");

    expect(heading).toBeInTheDocument();
    });


    test("testing wheather the button is  loaded",()=>{
    render(<Contact/>);

    const button = screen.getByRole("button");

    expect(button).toBeInTheDocument();
    });


    test("should load input name inside contact component",()=>{
    render(<Contact/>);

    const inputName = screen.getByPlaceholderText("name");
     
    expect(inputName).toBeInTheDocument();
    });

    test("should load two input boxes on the contact component",()=>{
    render(<Contact/>);

    const inputBoxes = screen.getAllByRole("textbox");
 
    expect(inputBoxes.length).toBe(2);

    });
    
});


