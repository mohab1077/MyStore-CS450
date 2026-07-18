import { CancelledState, DeliveredState, PendingState, ProcessingState, ShippedState } from "./statePattren";
type OrderStatus =
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Pending"
  | "Cancelled";

export class OrderStateFactory {
  static create(status: OrderStatus){
    switch (status) {
      case "Pending":
        return new PendingState();

      case "Processing":
        return new ProcessingState();

      case "Shipped":
        return new ShippedState();

      case "Delivered":
        return new DeliveredState();

      case "Cancelled":
        return new CancelledState();

      default:
        throw new Error("Invalid order status");
    }
  }
}