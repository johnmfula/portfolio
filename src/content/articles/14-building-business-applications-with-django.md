---json
{
  "id": 14,
  "title": "Building Business Applications with Django: A Practical Guide",
  "seoTitle": "Building Business Applications with Django: Practical Guide",
  "slug": "building-business-applications-with-django",
  "categorySlug": "tutorials",
  "metaDescription": "Build reliable business applications with Django 5 and DRF. Covers PostgreSQL models, atomic transactions, permissions, ModelForms, testing, and deployment.",
  "excerpt": "A practical Django 5 and Django REST Framework walkthrough for building an Inventory Management module with PostgreSQL constraints, atomic stock updates, permissions, ModelForms, APIs, and tests.",
  "primaryKeyword": "Django business application development",
  "secondaryKeywords": [
    "Django 5 inventory tutorial",
    "Django REST Framework ModelViewSet",
    "Django atomic transactions",
    "Django PermissionRequiredMixin",
    "Python enterprise web application"
  ],
  "tags": [
    "Django",
    "Python",
    "Django REST Framework",
    "PostgreSQL",
    "Business Applications"
  ],
  "author": "John Mfula",
  "publishedAt": "2026-12-07",
  "updatedAt": "2026-12-07",
  "readingTime": "11 min read",
  "featuredImage": "/images/insights/building-business-applications-with-django.svg",
  "ogImage": "/images/insights/og/building-business-applications-with-django.jpg",
  "imageAlt": "Layered architecture of a Django 5 business application showing PostgreSQL models, transactional service layer, server-rendered views, permissions, and DRF API",
  "imageCaption": "Modular Django business application architecture combining relational integrity in PostgreSQL, atomic stock services, built-in RBAC permissions, and Django REST Framework endpoints.",
  "featured": false,
  "popular": false,
  "ctaHeadline": "Building a Python & Django business system or internal portal? Let's discuss your roadmap.",
  "ctaDescription": "From custom inventory control and ERP portals to reporting back-offices integrated with mobile apps, we engineer maintainable Python and Django systems designed around your operational workflows.",
  "ctaServiceSlug": "web-development",
  "ctaButtonLabel": "Request Engineering Consultation",
  "whatsappMessage": "Hello John, I read your Django business application guide and would like to discuss building a Python and Django system for our organisation.",
  "relatedSlugs": [
    "building-rest-apis-with-laravel",
    "choosing-database-for-enterprise-applications",
    "digital-inventory-management"
  ],
  "faqs": [
    {
      "question": "Why is Django a strong choice for internal business applications and ERP modules?",
      "answer": "Django ships with a mature relational ORM, database migrations, authentication, fine-grained group and model permissions, CSRF protection, and an administration interface out of the box. This allows engineering teams to focus on domain rules—such as stock control, approvals, and financial ledgers—instead of assembling security primitives from scratch."
    },
    {
      "question": "Why should stock updates use transaction.atomic() and select_for_update() in Django?",
      "answer": "Without a database transaction and row-level lock, two warehouse clerks or point-of-sale requests deducting the same item simultaneously can read the same stale stock quantity and overwrite each other, leading to negative or inaccurate balances. Wrapping reads and writes in transaction.atomic() with select_for_update() serializes concurrent updates safely."
    },
    {
      "question": "Can one Django codebase power both an internal staff portal and a REST API for mobile apps?",
      "answer": "Yes. A clean approach is to place core business logic inside dedicated service functions and models, then expose those same domain operations through server-rendered Django views and ModelForms for internal back-office staff alongside Django REST Framework ViewSets for mobile or third-party integrations."
    },
    {
      "question": "Should I use the built-in Django Admin as my primary end-user business portal?",
      "answer": "Django Admin is excellent for internal engineering support, seed data inspection, and rapid prototyping, but it should rarely serve as the primary daily workspace for non-technical operations staff. Custom views with ModelForms and domain-specific workflows give you tighter control over approvals, audit trails, and usability."
    }
  ]
}
---

Business software lives and dies by data integrity, clear access control, and long-term maintainability. Whether you are building an inventory ledger, a procurement portal, a billing back-office, or a multi-branch operations tool, the hardest bugs rarely come from flashy frontend interactions—they come from race conditions on quantities, missing validation rules, unindexed tables, or loosely enforced staff permissions.

This guide to **Django business application development** walks through designing and implementing a realistic **Inventory Management module** using **Python 3.11+, Django 5.x (specifically Django 5.1+), and Django REST Framework (DRF) 3.15+**. Rather than stopping at basic CRUD scaffolding, we will combine PostgreSQL database constraints, atomic stock-movement transactions, server-rendered views with ModelForms, role-based permissions, a DRF API, automated tests, and production hardening.

If you are evaluating how digital stock control fits into broader operational workflows, read our business overview on [digital inventory management](/insights/inventory-sales-crm/digital-inventory-management/). If you are comparing frameworks across stacks, see our [Laravel REST API tutorial](/insights/tutorials/building-rest-apis-with-laravel/).

## Why Django Works So Well for Business Applications

Django's "batteries-included" philosophy is particularly valuable for internal systems and line-of-business software:

- **Schema discipline:** Django migrations keep relational models, indexes, and database-level `CheckConstraint` rules version-controlled alongside application code.
- **Built-in authentication and permissions:** Every model automatically generates `add`, `change`, `delete`, and `view` permissions that integrate cleanly with Groups, custom domain permissions, class-based views, and DRF.
- **Unified domain layer:** You can drive both fast server-rendered staff portals (`ModelForm` + Django templates) and JSON APIs (Django REST Framework) from the same models and transactional service layer.
- **Long-term stability:** Django's predictable release cadence, Long-Term Support (LTS) branches, and comprehensive [official Django 5.1 documentation](https://docs.djangoproject.com/en/5.1/) reduce maintenance risk over multi-year lifecycles.

## Project and Application Setup

Create an isolated Python virtual environment, install the core dependencies, and scaffold a project named `config` with a focused `inventory` app:

```bash
python -m venv .venv
source .venv/bin/activate  # On Windows PowerShell: .\.venv\Scripts\Activate.ps1

pip install "django>=5.1,<5.2" "djangorestframework>=3.15,<3.16" "psycopg[binary]>=3.2" gunicorn whitenoise

django-admin startproject config .
python manage.py startapp inventory
```

Register `rest_framework` and `inventory` inside `INSTALLED_APPS` in `config/settings.py`.

### Configuring PostgreSQL via Environment Variables

For business applications that handle concurrent writes, decimal financial values, and relational reporting, PostgreSQL is an ideal default—as discussed in our guide to [choosing a database for enterprise applications](/insights/software-architecture/choosing-database-for-enterprise-applications/). Configure `DATABASES` in `config/settings.py` using environment variables rather than hardcoded secrets:

```python
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = os.environ.get("DJANGO_DEBUG", "False").lower() == "true"
ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
    if host.strip()
]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ.get("POSTGRES_DB", "inventory_app"),
        "USER": os.environ.get("POSTGRES_USER", "postgres"),
        "PASSWORD": os.environ.get("POSTGRES_PASSWORD", ""),
        "HOST": os.environ.get("POSTGRES_HOST", "127.0.0.1"),
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
        "CONN_MAX_AGE": 60,
    }
}
```

Setting `CONN_MAX_AGE` enables persistent database connections across requests, reducing TCP and PostgreSQL authentication overhead under steady internal traffic. If you later deploy behind an external connection pooler such as PgBouncer in transaction pooling mode, set `CONN_MAX_AGE` to `0` and enable `DISABLE_SERVER_SIDE_CURSORS = True` so Django does not hold connection-scoped state across pooled sessions.

At this stage, also make sure your `TIME_ZONE` is configured intentionally (storing timestamps in UTC via `USE_TZ = True` and converting at the display layer for local branch operations). Consistent UTC storage prevents subtle reconciliation mismatches when generating daily sales or stock-movement reports across branches or daylight-saving boundaries.

## Designing Domain Models with Constraints and Atomic Transactions

An inventory module needs more than a mutable `quantity` column; it needs an auditable history of every receipt, dispatch, and adjustment. In `inventory/models.py`, define `Category`, `InventoryItem`, and `StockMovement` with explicit foreign-key protection (`on_delete=models.PROTECT`) and database-level constraints (using Django 5.1's `condition=` parameter on `CheckConstraint`):

```python
from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models, transaction


class Category(models.Model):
    name = models.CharField(max_length=120, unique=True)
    code = models.CharField(max_length=32, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]
        verbose_name_plural = "categories"

    def __str__(self) -> str:
        return f"{self.code} - {self.name}"


class InventoryItem(models.Model):
    sku = models.CharField(max_length=64, unique=True)
    name = models.CharField(max_length=180)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="items",
    )
    unit_price = models.DecimalField(max_digits=12, decimal_places=2)
    quantity_on_hand = models.PositiveIntegerField(default=0)
    reorder_level = models.PositiveIntegerField(default=10)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sku"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(unit_price__gte=0),
                name="inventory_item_unit_price_gte_0",
            ),
        ]
        permissions = [
            ("adjust_stock", "Can record manual stock adjustments"),
        ]

    def __str__(self) -> str:
        return f"{self.sku} ({self.name})"


class StockMovement(models.Model):
    class MovementType(models.TextChoices):
        STOCK_IN = "IN", "Stock In"
        STOCK_OUT = "OUT", "Stock Out"
        ADJUSTMENT = "ADJ", "Manual Adjustment"

    item = models.ForeignKey(
        InventoryItem,
        on_delete=models.PROTECT,
        related_name="movements",
    )
    movement_type = models.CharField(max_length=3, choices=MovementType.choices)
    quantity = models.PositiveIntegerField()
    reference = models.CharField(max_length=100)
    recorded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="stock_movements",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(quantity__gt=0),
                name="stock_movement_quantity_gt_0",
            ),
        ]
```

### Enforcing Safe Stock Updates with `transaction.atomic()`

Notice three deliberate schema choices in the models above before moving on to business logic:

- **Protective foreign keys (`on_delete=models.PROTECT`):** Business applications should never silently cascade-delete historical categories, users, or items that already appear on invoices or stock ledgers. `PROTECT` forces the application to deactivate obsolete records (`is_active=False`) instead of destroying audit history.
- **Database-enforced `CheckConstraint` rules:** Application-level validation protects normal form and API submissions, while PostgreSQL `CHECK` constraints enforce invariants even if a background script, data migration, or manual SQL repair touches the table.
- **Custom domain permissions:** Declaring `("adjust_stock", "Can record manual stock adjustments")` in `InventoryItem.Meta.permissions` creates a first-class permission managed by Django's migration framework, allowing managers to grant stock-adjustment authority separately from everyday goods-received or dispatch access.

Never modify `quantity_on_hand` directly inside a view or serializer without locking the row. In a busy warehouse or retail counter, two concurrent checkout requests reading `quantity_on_hand = 5` at the same millisecond can both pass an unlocked balance check and write back inconsistent totals. Create a dedicated service function in `inventory/services.py` using `@transaction.atomic` and `select_for_update()` (see the [Django Database Transactions documentation](https://docs.djangoproject.com/en/5.1/topics/db/transactions/)):

```python
from django.core.exceptions import ValidationError
from django.db import transaction

from .models import InventoryItem, StockMovement


@transaction.atomic
def record_stock_movement(
    *,
    item_id: int,
    movement_type: str,
    quantity: int,
    reference: str,
    user,
) -> StockMovement:
    if quantity <= 0:
        raise ValidationError("Movement quantity must be greater than zero.")

    item = InventoryItem.objects.select_for_update().get(pk=item_id)

    if movement_type == StockMovement.MovementType.STOCK_IN:
        item.quantity_on_hand += quantity
    elif movement_type == StockMovement.MovementType.STOCK_OUT:
        if item.quantity_on_hand < quantity:
            raise ValidationError(
                f"Insufficient stock for {item.sku}: available {item.quantity_on_hand}, requested {quantity}."
            )
        item.quantity_on_hand -= quantity
    elif movement_type == StockMovement.MovementType.ADJUSTMENT:
        if not user.has_perm("inventory.adjust_stock"):
            raise ValidationError("You do not have permission to perform manual stock adjustments.")
        item.quantity_on_hand = quantity
    else:
        raise ValidationError("Unsupported stock movement type.")

    item.save(update_fields=["quantity_on_hand", "updated_at"])

    return StockMovement.objects.create(
        item=item,
        movement_type=movement_type,
        quantity=quantity,
        reference=reference.strip(),
        recorded_by=user,
    )
```

Because both the balance update and the `StockMovement` ledger entry execute inside one atomic transaction, either both succeed or neither is committed. If PostgreSQL encounters a constraint violation or the process crashes mid-operation, the database rolls back automatically so stock balances never drift from the movement ledger. Generate and apply your migrations with `python manage.py makemigrations` and `python manage.py migrate`.

In larger Django projects, placing workflows like `record_stock_movement()` inside a dedicated `services.py` module keeps models focused on data structure and invariants while ensuring your HTML views, DRF endpoints, management commands, and Celery tasks all execute identical business rules.

## ModelForms, Views, URLs, and Built-In Permissions

For internal business staff working in a browser, Django's `ModelForm` and class-based views provide fast, CSRF-protected workflows with strong server-side validation. In `inventory/forms.py`:

```python
from decimal import Decimal
from django import forms
from .models import InventoryItem


class InventoryItemForm(forms.ModelForm):
    class Meta:
        model = InventoryItem
        fields = ["sku", "name", "category", "unit_price", "reorder_level", "is_active"]

    def clean_sku(self) -> str:
        return self.cleaned_data["sku"].strip().upper()

    def clean_unit_price(self) -> Decimal:
        price = self.cleaned_data["unit_price"]
        if price < Decimal("0.00"):
            raise forms.ValidationError("Unit price cannot be negative.")
        return price
```

Notice that `quantity_on_hand` is intentionally excluded from `InventoryItemForm` so staff cannot bypass the audited `record_stock_movement()` service when changing stock counts.

Next, secure your views in `inventory/views.py` using `LoginRequiredMixin` and `PermissionRequiredMixin` (detailed in the [Django Authentication and Permissions documentation](https://docs.djangoproject.com/en/5.1/topics/auth/default/)):

```python
from django.contrib.auth.mixins import LoginRequiredMixin, PermissionRequiredMixin
from django.urls import reverse_lazy
from django.views.generic import CreateView, ListView

from .forms import InventoryItemForm
from .models import InventoryItem


class InventoryListView(LoginRequiredMixin, PermissionRequiredMixin, ListView):
    model = InventoryItem
    permission_required = "inventory.view_inventoryitem"
    template_name = "inventory/item_list.html"
    context_object_name = "items"
    paginate_by = 25

    def get_queryset(self):
        return InventoryItem.objects.select_related("category").filter(is_active=True)


class InventoryCreateView(LoginRequiredMixin, PermissionRequiredMixin, CreateView):
    model = InventoryItem
    form_class = InventoryItemForm
    permission_required = "inventory.add_inventoryitem"
    template_name = "inventory/item_form.html"
    success_url = reverse_lazy("inventory:item-list")
```

Wire the routes cleanly in `inventory/urls.py`:

```python
from django.urls import path
from .views import InventoryCreateView, InventoryListView

app_name = "inventory"

urlpatterns = [
    path("", InventoryListView.as_view(), name="item-list"),
    path("new/", InventoryCreateView.as_view(), name="item-create"),
]
```

Using `select_related("category")` on list views performs a SQL `INNER JOIN` in a single query, eliminating the classic N+1 query problem when templates display each item's category name across a 25-row page.

### Role-Based Access Control with Groups and Custom Permissions

In day-to-day operations, avoid assigning individual permissions directly to user accounts. Instead, define clear **Django Groups** mapped to business roles—for example, *Warehouse Clerk* (`view_inventoryitem`, `add_stockmovement`), *Inventory Supervisor* (`add_inventoryitem`, `change_inventoryitem`, `adjust_stock`), and *Finance Auditor* (`view_inventoryitem`, `view_stockmovement`). When an employee changes departments or leaves the company, updating their group membership or toggling `is_active = False` updates access consistently across both web views and REST endpoints.

If a view needs to guard a custom domain action such as manual stock adjustments, pass `permission_required = "inventory.adjust_stock"` to `PermissionRequiredMixin` (or check `request.user.has_perm("inventory.adjust_stock")` inside your view and service layer) so authorization cannot be bypassed even if a user crafts a direct `POST` request.

## Exposing a REST API with Django REST Framework

When warehouse barcode scanners, mobile apps, or external ERP tools need programmatic access to your inventory module, **Django REST Framework** layers cleanly over the same models and permissions. First, configure safe DRF defaults in `config/settings.py`:

```python
REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 25,
}
```

Create a serializer in `inventory/serializers.py` that keeps `quantity_on_hand` read-only on item creation/update and validates incoming pricing:

```python
from decimal import Decimal
from rest_framework import serializers
from .models import InventoryItem


class InventoryItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = InventoryItem
        fields = [
            "id",
            "sku",
            "name",
            "category",
            "category_name",
            "unit_price",
            "quantity_on_hand",
            "reorder_level",
            "is_active",
            "updated_at",
        ]
        read_only_fields = ["id", "quantity_on_hand", "updated_at"]

    def validate_sku(self, value: str) -> str:
        return value.strip().upper()

    def validate_unit_price(self, value: Decimal) -> Decimal:
        if value < Decimal("0.00"):
            raise serializers.ValidationError("Unit price must be zero or greater.")
        return value
```

Then expose a `ModelViewSet` in `inventory/api_views.py` enforcing both authentication and Django's built-in model permissions (`DjangoModelPermissions`), as documented in the [Django REST Framework documentation](https://www.django-rest-framework.org/):

```python
from rest_framework import permissions, viewsets
from .models import InventoryItem
from .serializers import InventoryItemSerializer


class InventoryItemViewSet(viewsets.ModelViewSet):
    serializer_class = InventoryItemSerializer
    permission_classes = [permissions.IsAuthenticated, permissions.DjangoModelPermissions]

    def get_queryset(self):
        return InventoryItem.objects.select_related("category").all()
```

Register both your staff portal URLs and your DRF router inside `config/urls.py`:

```python
from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from inventory.api_views import InventoryItemViewSet

router = DefaultRouter()
router.register(r"inventory/items", InventoryItemViewSet, basename="api-inventory-item")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("inventory/", include("inventory.urls")),
    path("api/v1/", include(router.urls)),
]
```

How does `DjangoModelPermissions` work behind the scenes? It maps incoming HTTP verbs directly to Django's model permissions: `POST` requires `inventory.add_inventoryitem`, `PUT` and `PATCH` require `inventory.change_inventoryitem`, and `DELETE` requires `inventory.delete_inventoryitem`. Note that by default `DjangoModelPermissions` permits `GET` requests for any authenticated user; if you also want read access gated by `inventory.view_inventoryitem`, subclass `DjangoModelPermissions` and map `"GET": ["%(app_label)s.view_%(model_name)s"]` inside `perms_map`.

To record stock movements over the API, add a custom DRF `@action(detail=True, methods=["post"])` on `InventoryItemViewSet` (or a dedicated `StockMovementViewSet`) that validates payload fields via a serializer and delegates directly to `record_stock_movement()`. Catch Django's `ValidationError` and translate it into a DRF `400 Bad Request` response so mobile and web clients receive structured error JSON while still respecting the exact same row-locking rules as your internal portal.

## Automated Testing with `TestCase` and `APITestCase`

Business rules deserve repeatable verification before every release. Combine Django's `TestCase` for transactional service logic with DRF's `APITestCase` for API access control in `inventory/tests.py`:

```python
from decimal import Decimal
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.core.exceptions import ValidationError
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Category, InventoryItem, StockMovement
from .services import record_stock_movement

User = get_user_model()


class StockMovementServiceTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="clerk", password="StrongPassword123!")
        self.category = Category.objects.create(name="Hardware", code="HW")
        self.item = InventoryItem.objects.create(
            sku="HW-001",
            name="POS Cash Drawer",
            category=self.category,
            unit_price=Decimal("850.00"),
            quantity_on_hand=5,
        )

    def test_stock_out_deducts_quantity_and_records_movement(self):
        movement = record_stock_movement(
            item_id=self.item.id,
            movement_type=StockMovement.MovementType.STOCK_OUT,
            quantity=3,
            reference="INV-2026-0041",
            user=self.user,
        )
        self.item.refresh_from_db()
        self.assertEqual(self.item.quantity_on_hand, 2)
        self.assertEqual(movement.quantity, 3)

    def test_stock_out_rejects_insufficient_balance(self):
        with self.assertRaises(ValidationError):
            record_stock_movement(
                item_id=self.item.id,
                movement_type=StockMovement.MovementType.STOCK_OUT,
                quantity=10,
                reference="INV-2026-0042",
                user=self.user,
            )
        self.item.refresh_from_db()
        self.assertEqual(self.item.quantity_on_hand, 5)


class InventoryApiTests(APITestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Networking", code="NET")
        self.user = User.objects.create_user(username="manager", password="StrongPassword123!")
        add_perm = Permission.objects.get(codename="add_inventoryitem")
        view_perm = Permission.objects.get(codename="view_inventoryitem")
        self.user.user_permissions.add(add_perm, view_perm)

    def test_unauthenticated_request_is_denied(self):
        response = self.client.get("/api/v1/inventory/items/")
        self.assertIn(response.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))

    def test_authorized_user_can_create_item(self):
        self.client.force_authenticate(user=self.user)
        response = self.client.post(
            "/api/v1/inventory/items/",
            {
                "sku": "net-104",
                "name": "Managed 24-Port Switch",
                "category": self.category.id,
                "unit_price": "2400.00",
                "reorder_level": 4,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["sku"], "NET-104")
        self.assertEqual(response.data["quantity_on_hand"], 0)
```

Run the suite via `python manage.py test inventory`. Django automatically spins up an isolated test database, applies your migrations, wraps each `TestCase` method in a rolled-back transaction for speed, and tears the database down when finished. As your application grows, add tests specifically verifying permission boundaries—confirming, for example, that a *Warehouse Clerk* receives `403 Forbidden` when attempting a manual stock adjustment—alongside boundary tests for zero or negative quantities.

## Production Deployment Considerations

Before deploying a Django business application to staff or customers, work through the official [Django Deployment Checklist](https://docs.djangoproject.com/en/5.1/howto/deployment/checklist/) and enforce these baseline controls:

- **Application Server & Reverse Proxy:** Never use `runserver` in production. Run Django with **Gunicorn** (for example, `gunicorn config.wsgi:application --workers 3 --bind 127.0.0.1:8000`) behind Nginx or a managed HTTPS load balancer that handles TLS termination, request buffering, and client timeouts.
- **Strict Environment Isolation:** Keep `DEBUG = False`, load `DJANGO_SECRET_KEY` and database credentials from environment variables or a secrets manager, and set explicit `ALLOWED_HOSTS` plus `CSRF_TRUSTED_ORIGINS` for every production domain.
- **Static and Media Files:** Collect static assets during your build pipeline with `python manage.py collectstatic --noinput` and serve them through **WhiteNoise** (`whitenoise.middleware.WhiteNoiseMiddleware`) or dedicated object storage and a CDN. Never store user-uploaded attachments (invoices, receipts, delivery notes) solely on ephemeral container disks—stream them to S3-compatible object storage with private access controls.
- **Security Middleware Headers:** Keep `django.middleware.security.SecurityMiddleware` enabled at the top of `MIDDLEWARE`, and configure `SECURE_SSL_REDIRECT = True`, `SESSION_COOKIE_SECURE = True`, `CSRF_COOKIE_SECURE = True`, `SECURE_HSTS_SECONDS`, and `SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")` when terminating TLS at Nginx or a cloud load balancer.
- **Automated Pre-Flight Checks and Backups:** Run `python manage.py check --deploy` in CI/CD pipelines so missing security settings fail the build before reaching production, and pair scheduled PostgreSQL logical/WAL backups with periodic restore drills so your inventory and financial history remain recoverable.

<!-- Temporarily disabled commercial service & consultation CTA:
If your organisation is planning a custom Python and Django portal, ERP module, or integrated backend API, explore our [Full-Stack Web Development](/services/web-development/) and [API Development & System Integration](/services/api-development-integration/) services, or [request an engineering consultation](/consultation/) to review your technical architecture.
-->
