import { expect } from "@playwright/test";

export const responseStructure = expect.objectContaining({
  firstname: expect.any(String),
  lastname: expect.any(String),
  totalprice: expect.any(Number),
  depositpaid: expect.any(Boolean),
  bookingdates: expect.objectContaining({
    checkin: expect.any(String),
    checkout: expect.any(String),
  })
});

export const dataStructure = expect.objectContaining({
  id: expect.anything(), // Accepts any value except null or undefined
  name: expect.any(String),
  age: expect.any(Number),
  skills: expect.arrayContaining([expect.any(String)]),
  device: "Laptop", // Exact match for the device property
  isStudent: expect.any(Boolean),
});
