import { Provider } from "../models/provider.model.js";
import { Order } from "../models/order.model.js";
import { Product } from "../models/product.model.js";
import { Customer } from "../models/customer.model.js";

import seedOrders from "./data/order.json" with { type: "json" };
import { logger } from "../utils/logger.js";

export const seed = async () => {
  try {
    await Order.deleteMany();

    for (const order of seedOrders) {
      const c = await Customer.findOne({ mail: order.orderOwnerEmail });

      let p = [];
      for (const product of order.products) {
        const _c = await Customer.findOne({ mail: product.productOwnerEmail });
        const _p = await Product.findOne({
          name: product.productName,
          createdBy: _c._id,
        });
        p.push({ id: _p._id });
      }
      const provider = await Provider.findOne({ name: order.shipping.providerName });
      await Order.create({
        ownerId: c._id,
        products: p,
        subtotal: order.subtotal,
        status: order.status,
        shipping: {
          providerId: provider._id,
          pickupAddress: order.shipping.pickupAddress,
          deliveryAddress: order.shipping.deliveryAddress,
          expectedDeliveryDate: order.shipping.expectedDeliveryDate,
          actualDeliveryDate: order.shipping.actualDeliveryDate,
          fee: order.shipping.fee,
        },
      });
    }
  } catch (error) {
    logger.error("[SEED] Error", error);
  }
};
