import { db } from "../db/index.js";
import { URLTable } from "../models/url.models.js";
import { shortenUrlRequestSchema } from "../validation/request.validation.js";
import { nanoid } from "nanoid";
import { and, eq } from "drizzle-orm";

export const createShortUrl = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res
        .status(401)
        .json({ err: "user must be logged in to access this resource" });
    }

    const validationResult = await shortenUrlRequestSchema.safeParseAsync(
      req.body
    );
    if (validationResult.error) {
      return res.status(400).json({ error: validationResult.error.format() });
    }
    const { url, code } = validationResult.data;
    const shortCode = code ?? nanoid(6);

    const [result] = await db
      .insert(URLTable)
      .values({
        shortCode,
        targetURL: url,
        userId: req.user.id,
      })
      .returning({
        id: URLTable.id,
        shortCode: URLTable.shortCode,
        targetURL: URLTable.targetURL,
      });

    return res.status(201).json({
      id: result.id,
      shortCode: result.shortCode,
      targetURL: result.targetURL,
    });
  } catch (error) {
    const dbError = error.cause || error;
    if (
      dbError.code === "23505" &&
      dbError.constraint === "urls_short_code_unique"
    ) {
      return res.status(409).json({
        message:
          "This short code is already taken. Please choose a different one.",
        error: "DUPLICATE_CODE",
      });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};

export const shortcodeRedirect = async (req, res) => {
  try {
    const code = req.params.shortcode;
    const [result] = await db
      .select()
      .from(URLTable)
      .where(eq(URLTable.shortCode, code));

    if (!result) {
      return res.status(404).json({ message: "invalid url" });
    }
    return res.redirect(result.targetURL);
  } catch (error) {
    console.error("Error during redirection:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllCodes = async (req, res) => {
  try {
    const urls = await db
      .select()
      .from(URLTable)
      .where(eq(URLTable.userId, req.user.id));

    return res.status(200).json({ urls });
  } catch (error) {
    console.error("Error fetching URLs:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const id = req.params.id;

    const [deletedUrl] = await db
      .delete(URLTable)
      .where(and(eq(URLTable.id, id), eq(URLTable.userId, req.user.id)))
      .returning({ id: URLTable.id });

    if (!deletedUrl) {
      return res.status(404).json({
        message: "URL not found or you don't have permission to delete it",
      });
    }

    return res.status(200).json({ message: "URL deleted successfully" });
  } catch (error) {
    console.error("Error deleting URL:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
