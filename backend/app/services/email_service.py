from fastapi_mail import (
    FastMail,
    MessageSchema,
    ConnectionConfig
)

from app.config import (
    MAIL_USERNAME,
    MAIL_PASSWORD,
    MAIL_FROM,
    MAIL_PORT,
    MAIL_SERVER
)

conf = ConnectionConfig(
    MAIL_USERNAME=MAIL_USERNAME,
    MAIL_PASSWORD=MAIL_PASSWORD,
    MAIL_FROM=MAIL_FROM,
    MAIL_PORT=MAIL_PORT,
    MAIL_SERVER=MAIL_SERVER,
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True
)


async def send_order_confirmation_email(
    email: str
):

    message = MessageSchema(
        subject="Order Confirmation",
        recipients=[email],
        body="Your order has been placed successfully.",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(
        message
    )


async def send_payment_receipt_email(
    email: str
):

    message = MessageSchema(
        subject="Payment Receipt",
        recipients=[email],
        body="Your payment was completed successfully.",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(
        message
    )


async def send_employee_invitation_email(
    email: str
):

    message = MessageSchema(
        subject="Employee Invitation",
        recipients=[email],
        body="You have been invited to join the restaurant franchise.",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(
        message
    )


async def send_low_stock_alert_email(
    email: str,
    item_name: str
):

    message = MessageSchema(
        subject="Low Inventory Alert",
        recipients=[email],
        body=f"{item_name} is running low on stock.",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(
        message
    )


async def send_monthly_sales_summary_email(
    email: str,
    total_sales: float
):

    message = MessageSchema(
        subject="Monthly Sales Summary",
        recipients=[email],
        body=f"Total Monthly Sales: {total_sales}",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(
        message
    )