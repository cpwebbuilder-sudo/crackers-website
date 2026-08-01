import db from "../config/db.js";

export const createEnquiry = async (req, res) => {
  let connection;

  try {
    const { customer, products, subtotal } = req.body;

    // Validate customer
    if (!customer?.name || !customer?.phone || !customer?.city) {
      return res.status(400).json({
        success: false,
        message: "Name, phone number and city are required.",
      });
    }

    // Validate products
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please add at least one product.",
      });
    }

    const enquiryNumber = `ENQ-${Date.now()}`;

    connection = await db.getConnection();

    // Start transaction
    await connection.beginTransaction();

    // Save main enquiry
    const [enquiryResult] = await connection.execute(
      `
      INSERT INTO enquiries (
        enquiry_number,
        customer_name,
        phone,
        email,
        city,
        address,
        message,
        subtotal
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        enquiryNumber,
        customer.name,
        customer.phone,
        customer.email || null,
        customer.city,
        customer.address || null,
        customer.message || null,
        Number(subtotal) || 0,
      ]
    );

    const enquiryId = enquiryResult.insertId;

    // Save enquiry products
    for (const product of products) {
      const quantity = Number(product.quantity) || 1;
      const price = Number(product.price) || 0;
      const total = quantity * price;

      await connection.execute(
        `
        INSERT INTO enquiry_items (
          enquiry_id,
          product_id,
          product_name,
          quantity,
          price,
          total
        )
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
          enquiryId,
          product.id?.toString() || null,
          product.name || "Product",
          quantity,
          price,
          total,
        ]
      );
    }

    // Everything successful
    await connection.commit();

    console.log(`Enquiry saved: ${enquiryNumber}`);

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully.",
      enquiryNumber,
      enquiryId,
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Create enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit enquiry.",
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
};