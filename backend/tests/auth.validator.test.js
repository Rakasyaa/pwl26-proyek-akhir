import { describe, expect, it } from "vitest";
import { skemaLogin, skemaRegister } from "../src/validators/auth.validator.js";

describe("Validasi autentikasi", () => {
  it("menerima email akun demo dengan domain .test saat login", () => {
    const { error, value } = skemaLogin.validate({
      email: "admin@mcufilm.test",
      password: "Admin123!",
    });

    expect(error).toBeUndefined();
    expect(value.email).toBe("admin@mcufilm.test");
  });

  it("tetap menolak format email yang tidak valid", () => {
    const { error } = skemaRegister.validate({
      nama: "Pengguna Baru",
      email: "email-tidak-valid",
      password: "Password123!",
    });

    expect(error).toBeDefined();
  });
});
