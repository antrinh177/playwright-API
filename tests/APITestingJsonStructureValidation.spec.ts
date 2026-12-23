import {test, expect} from "@playwright/test";
import { responseStructure, dataStructure } from "../testdata/jsonStructureValidationData";

test("JSON Structure Validation", async () => {
    const empData = {
        id: 1,
        name: "An Tr",
        age: 30,
        skills: ["JavaScript", "TypeScript", "Playwright"],
        device: 'Laptop',
        isStudent: false
    }

    // Assertions using the imported dataStructure
    expect(empData).toMatchObject(dataStructure);

})

test("API Response JSON Structure Validation using data file", async ({request}) => {
    const getResponse = await request.get("/booking/1");

    const jsonResponse = await getResponse.json();

    // Assertions using the imported responseStructure 
    expect(jsonResponse).toMatchObject(responseStructure);
})