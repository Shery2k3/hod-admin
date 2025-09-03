"use client";
import { useState, useMemo } from "react";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { useOrders } from "@/hooks/useOrders";
import OrdersList from "./components/OrdersList";
import { Input } from "antd";

const { Search } = Input;

export default function Page() {
  const {
    data: orders,
    isLoading: isLoadingOrders,
    error: ordersError,
  } = useOrders();

  const [searchTerm, setSearchTerm] = useState("");

  // Filter orders by orderId, email, or fullName
  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    if (!searchTerm) return orders;

    const lower = searchTerm.toLowerCase();
    return orders.filter((order: any) => {
      return (
        String(order.orderId).includes(lower) ||
        order.formValues?.email?.toLowerCase().includes(lower) ||
        order.formValues?.fullName?.toLowerCase().includes(lower)
      );
    });
  }, [orders, searchTerm]);

  return (
    <FullPageLayout title="Orders">
      {isLoadingOrders ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            textAlign: "center",
            padding: "40px",
          }}
        >
          Loading orders...
        </div>
      ) : (
        <>
          <div>
            <Input
              placeholder="Search by Order ID, Email, or Name"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <OrdersList orders={filteredOrders} />
        </>
      )}
    </FullPageLayout>
  );
}
