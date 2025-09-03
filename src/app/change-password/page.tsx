"use client";
import React from "react";
import { useChangePassword } from "@/hooks/use-login";
import { FullPageLayout } from "@/components/layout/FullPageLayout";
import { Button, Card, Col, Form, Input, Row } from "antd";
import { useForm } from "antd/es/form/Form";

export interface ConfirmPassword {
  currentPassword: string;
  newPassword: string;
}

const ChangePasswordPage = () => {
  const { changePassword, isLoading } = useChangePassword();
  const [form] = useForm();

  const onFinish = (values: ConfirmPassword) => {
    changePassword(values.currentPassword, values.newPassword);
  };

  return (
    <FullPageLayout title="Change Password">
      <Card title="Change Password" variant="borderless" loading={isLoading}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={[24, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Old Password"
                name="currentPassword"
                rules={[
                  { required: true, message: "Please enter your old password" },
                ]}
              >
                <Input.Password placeholder="Enter old password" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="New Password"
                name="newPassword"
                rules={[
                  { required: true, message: "Please enter your new password" },
                  { min: 8, message: "Password must be at least 8 characters" }
                ]}
              >
                <Input.Password placeholder="Enter new password" />
              </Form.Item>
            </Col>
          </Row>
          <div
            style={{
              marginTop: 12,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button type="primary" htmlType="submit" loading={isLoading}>
              Save Password
            </Button>
          </div>
        </Form>
      </Card>
    </FullPageLayout>
  );
};

export default ChangePasswordPage;
