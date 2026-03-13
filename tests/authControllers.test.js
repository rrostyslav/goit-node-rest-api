import { jest } from "@jest/globals";

const mockGetUserByEmail = jest.fn();
const mockUpdateUserToken = jest.fn();
const mockCompare = jest.fn();
const mockSign = jest.fn();
const mockValidate = jest.fn();

await jest.unstable_mockModule("../services/authServices.js", () => ({
  createUser: jest.fn(),
  getUserByEmail: mockGetUserByEmail,
  getUserByVerificationToken: jest.fn(),
  updateUserAvatar: jest.fn(),
  updateUserToken: mockUpdateUserToken,
  verifyUser: jest.fn(),
}));

await jest.unstable_mockModule("../services/mailServices.js", () => ({
  sendVerificationEmail: jest.fn(),
}));

await jest.unstable_mockModule("nanoid", () => ({
  nanoid: jest.fn(),
}));

await jest.unstable_mockModule("bcryptjs", () => ({
  default: {
    compare: mockCompare,
    hash: jest.fn(),
  },
}));

await jest.unstable_mockModule("jsonwebtoken", () => ({
  default: {
    sign: mockSign,
  },
}));

await jest.unstable_mockModule("../schemas/authSchemas.js", () => ({
  authSchema: {
    validate: mockValidate,
  },
  emailSchema: {
    validate: jest.fn(),
  },
}));

const { login } = await import("../controllers/authControllers.js");

describe("login controller", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("returns 200, token and user with email and subscription strings", async () => {
    const req = {
      body: {
        email: "test@example.com",
        password: "password123",
      },
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();
    const user = {
      id: 1,
      email: "test@example.com",
      password: "hashed-password",
      subscription: "starter",
      verify: true,
    };

    mockValidate.mockReturnValue({
      error: null,
      value: req.body,
    });
    mockGetUserByEmail.mockResolvedValue(user);
    mockCompare.mockResolvedValue(true);
    mockSign.mockReturnValue("test-token");
    mockUpdateUserToken.mockResolvedValue({
      ...user,
      token: "test-token",
    });

    await login(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      token: "test-token",
      user: {
        email: "test@example.com",
        subscription: "starter",
      },
    });

    const responseBody = res.json.mock.calls[0][0];

    expect(typeof responseBody.token).toBe("string");
    expect(typeof responseBody.user.email).toBe("string");
    expect(typeof responseBody.user.subscription).toBe("string");
    expect(next).not.toHaveBeenCalled();
  });
});
