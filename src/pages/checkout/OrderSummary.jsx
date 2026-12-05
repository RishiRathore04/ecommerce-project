
import axios from "axios";
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliveryOption } from "./DeliveryOptions";
import { useState } from "react";

export function OrderSummary({ cart, deliveryOptions, fetchCart }) {

  const [quantities, setQuantities] = useState({});
  const [editingProductId, setEditingProductId] = useState(null);

  return (
    <>
      <div className="order-summary">
        {deliveryOptions.length > 0 &&
          cart.map((cartItem) => {

            const selectedDeliveryOption = deliveryOptions.find(
              (deliveryOption) => {
                return deliveryOption.id === cartItem.deliveryOptionId;
              }
            );

            const deleteCartItem = async () => {
              await axios.delete(`/api/cart-items/${cartItem.productId}`);
              await fetchCart();
            };

            const updateCartItem = async () => {
              const newQuantity = Number(
                quantities[cartItem.productId] ?? cartItem.quantity
              );

              if (!Number.isInteger(newQuantity) || newQuantity < 1) {
                alert("Please enter a valid quantity");
                return;
              }

              await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity: newQuantity
              });

              setEditingProductId(null);
              await fetchCart();
            };

            return (
              <div key={cartItem.productId} className="cart-item-container">

                <div className="delivery-date">
                  Delivery date:{" "}
                  {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs)
                    .format("dddd, MMMM D")}
                </div>

                <div className="cart-item-details-grid">

                  <img
                    className="product-image"
                    src={cartItem.product.image}
                  />

                  <div className="cart-item-details">

                    <div className="product-name">
                      {cartItem.product.name}
                    </div>

                    <div className="product-price">
                      {formatMoney(cartItem.product.priceCents)}
                    </div>

                    <div className="product-quantity">

                      <span>
                        Quantity:{" "}
                        <span className="quantity-label">
                          {cartItem.quantity}
                        </span>
                      </span>

                      {editingProductId === cartItem.productId ? (
                        <>
                          <input
                            type="number"
                            min="1"
                            value={
                              quantities[cartItem.productId] ??
                              cartItem.quantity
                            }
                            onChange={(event) => {
                              setQuantities({
                                ...quantities,
                                [cartItem.productId]: event.target.value
                              });
                            }}
                          />

                          <span
                            className="update-quantity-link link-primary"
                            onClick={updateCartItem}
                          >
                            Save
                          </span>

                          <span
                            className="delete-quantity-link link-primary"
                            onClick={() => setEditingProductId(null)}
                          >
                            Cancel
                          </span>
                        </>
                      ) : (
                        <span
                          className="update-quantity-link link-primary"
                          onClick={() => {
                            setEditingProductId(cartItem.productId);

                            setQuantities({
                              ...quantities,
                              [cartItem.productId]: cartItem.quantity
                            });
                          }}
                        >
                          Update
                        </span>
                      )}

                      <span
                        className="delete-quantity-link link-primary"
                        onClick={deleteCartItem}
                      >
                        Delete
                      </span>

                    </div>
                  </div>

                  <DeliveryOption
                    cartItem={cartItem}
                    deliveryOptions={deliveryOptions}
                    fetchCart={fetchCart}
                  />

                </div>
              </div>
            );
          })}
      </div>
    </>
  );
}
