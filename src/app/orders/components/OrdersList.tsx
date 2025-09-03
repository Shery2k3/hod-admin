import {
  IconCalendarWeek,
  IconClock,
  IconCreditCard,
  IconMapPin,
  IconUser,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { Card, Divider, List, Tag, Typography } from "antd";

const { Title, Text } = Typography;

const OrdersList = ({ orders }: { orders: any[] }) => {
  const formatCurrency = (amount: any) => {
    return `Rs. ${amount?.toLocaleString() || 0}`;
  };
  return (
    <List
      itemLayout="vertical"
      dataSource={orders}
      pagination={{
        pageSize: 5,
        showTotal: (total, range) =>
          `${range[0]}-${range[1]} of ${total} orders`,
      }}
      renderItem={(order: any, index: number) => (
        <Card
          variant="borderless"
          style={{ marginBottom: "24px" }}
          title={
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white",
                paddingBlock: "30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-heading)",
                }}
              >
                <span style={{ letterSpacing: ".5px" }}>
                  Order #{order.orderId || `ORDER-${index + 1}`}
                </span>
              </div>
            </div>
          }
          extra={
            <div
              style={{
                textAlign: "right",
                color: "rgba(255,255,255,0.65)",
                fontSize: "12px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <IconCalendarWeek />
                {new Date(order.createdAt).toLocaleDateString()}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  marginTop: "2px",
                }}
              >
                <IconClock />
                {dayjs(order.createdAt).format('h:mm A')}
              </div>
            </div>
          }
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
              marginBottom: "24px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  color: "white",
                }}
              >
                <IconUser style={{ color: "#ff6b6b" }} />
                <Text strong style={{ color: "white" }}>
                  Customer Details
                </Text>
              </div>
              <div
                style={{
                  paddingLeft: "24px",
                  color: "var(--color-text-secondary)",
                  fontSize: "13px",
                }}
              >
                <div>
                  <Text style={{ color: "rgba(255,255,255,0.7)" }}>Name: </Text>
                  <Text strong style={{ color: "white" }}>
                    {order.formValues?.fullName}
                  </Text>
                </div>
                <div>
                  <Text style={{ color: "rgba(255,255,255,0.7)" }}>
                    Email:{" "}
                  </Text>
                  <Text style={{ color: "white" }}>
                    {order.formValues?.email}
                  </Text>
                </div>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  color: "white",
                }}
              >
                <IconMapPin style={{ color: "#ff6b6b" }} />
                <Text strong style={{ color: "white" }}>
                  Delivery Address
                </Text>
              </div>
              <div
                style={{
                  paddingLeft: "24px",
                  color: "white",
                  fontSize: "13px",
                }}
              >
                <Text style={{ color: "white" }}>
                  {order.formValues?.deliveryAddress}
                </Text>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  color: "white",
                }}
              >
                <IconCreditCard style={{ color: "#ff6b6b" }} />
                <Text strong style={{ color: "white" }}>
                  Payment
                </Text>
              </div>
              <div style={{ paddingLeft: "24px" }}>
                <Tag color="green" style={{ fontWeight: 600 }}>
                  {order.formValues?.paymentMethod}
                </Tag>
              </div>
            </div>
          </div>

          <Divider
            style={{ margin: "16px 0", borderColor: "rgba(255,255,255,0.1)" }}
          />

          <div>
            <Text
              strong
              style={{
                fontSize: "16px",
                marginBottom: "12px",
                display: "block",
                color: "white",
                letterSpacing: ".5px",
              }}
            >
              Order Items ({order.cart?.length || 0})
            </Text>
            <List
              size="small"
              dataSource={order.cart || []}
              renderItem={(item: any) => (
                <List.Item
                  style={{
                    padding: "12px 16px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "8px",
                    marginBottom: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <div>
                      <Text strong style={{ color: "white" }}>
                        {item.title}
                      </Text>
                      <div
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: "12px",
                        }}
                      >
                        Quantity: {item.quantity}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <Text strong style={{ color: "#52c41a" }}>
                        {formatCurrency(item.price * item.quantity)}
                      </Text>
                      <div
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: "12px",
                        }}
                      >
                        {formatCurrency(item.price)} each
                      </div>
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </div>

          <Divider
            style={{ margin: "16px 0", borderColor: "rgba(255,255,255,0.1)" }}
          />

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div
              style={{
                padding: "16px 24px",
                borderRadius: "12px",
                border: "1px solid rgba(93, 93, 93, 0.35)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.4)",
              }}
            >
              <Title
                level={4}
                style={{ margin: 0, color: "white", letterSpacing: ".5px" }}
              >
                Total: {formatCurrency(order.price?.totalPrice)}
              </Title>
            </div>
          </div>
        </Card>
      )}
    />
  );
};

export default OrdersList;
