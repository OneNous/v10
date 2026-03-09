// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByPlaceholderText } from "@testing-library/dom";
import ContactForm from "./ContactForm.astro";

describe("ContactForm", () => {
  it("renders the contact form and required fields", async () => {
    const root = await renderAstro(ContactForm);
    const form = root.querySelector("form");
    expect(form).toBeTruthy();

    expect(getByPlaceholderText(root, "firstname*")).toBeTruthy();
    expect(getByPlaceholderText(root, "lastname*")).toBeTruthy();
    expect(getByPlaceholderText(root, "Email*")).toBeTruthy();
    expect(getByPlaceholderText(root, "Phone Number*")).toBeTruthy();
    expect(getByPlaceholderText(root, "Your Message*")).toBeTruthy();
  });
});
