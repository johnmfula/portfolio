---json
{
  "id": 13,
  "title": "Building REST APIs with Laravel: A Practical Developer Guide",
  "seoTitle": "Building REST APIs with Laravel: Practical Developer Guide",
  "slug": "building-rest-apis-with-laravel",
  "categorySlug": "tutorials",
  "metaDescription": "Learn how to build production-ready REST APIs in Laravel 11/12 with Sanctum auth, Eloquent resources, validation, testing, and security best practices.",
  "excerpt": "A hands-on Laravel 11/12 tutorial covering Sanctum token authentication, Eloquent models, Form Requests, API Resources, versioned routes, error handling, automated tests, and production hardening.",
  "primaryKeyword": "Laravel REST API tutorial",
  "secondaryKeywords": [
    "Laravel 11 REST API",
    "Laravel Sanctum authentication",
    "Laravel API Resources",
    "Laravel Form Request validation",
    "PHP backend API development"
  ],
  "tags": [
    "Laravel",
    "PHP",
    "REST API",
    "Laravel Sanctum",
    "Backend Engineering"
  ],
  "author": "John Mfula",
  "publishedAt": "2026-12-07",
  "updatedAt": "2026-12-07",
  "readingTime": "11 min read",
  "featuredImage": "/images/insights/building-rest-apis-with-laravel.svg",
  "ogImage": "/images/insights/og/building-rest-apis-with-laravel.jpg",
  "imageAlt": "Architecture flow of a Laravel 11 REST API with Sanctum authentication, Form Request validation, Eloquent ORM, and API Resources",
  "imageCaption": "Request lifecycle of a versioned Laravel REST API from routing and Sanctum authentication to validated Eloquent persistence and JSON Resource responses.",
  "featured": false,
  "popular": true,
  "ctaHeadline": "Need a reliable Laravel API or backend integration for your platform? Let's talk engineering.",
  "ctaDescription": "Whether you are exposing internal ERP data to mobile apps, integrating payment gateways, or modernising a legacy PHP backend, we design secure, well-tested APIs built for long-term maintenance.",
  "ctaServiceSlug": "api-development-integration",
  "ctaButtonLabel": "Request Engineering Consultation",
  "whatsappMessage": "Hello John, I just read your Laravel REST API guide and would like to discuss a Laravel API or backend integration project.",
  "relatedSlugs": [
    "building-business-applications-with-django",
    "elixir-phoenix-scalable-backend-systems",
    "designing-scalable-business-management-systems"
  ],
  "faqs": [
    {
      "question": "Why does Laravel 11/12 require running php artisan install:api?",
      "answer": "Starting with Laravel 11, new applications ship with a streamlined directory structure and omit API scaffolding by default. Running php artisan install:api installs Laravel Sanctum, publishes its personal access token migrations, creates routes/api.php, and registers the /api route prefix in bootstrap/app.php."
    },
    {
      "question": "Should I use Laravel Sanctum or Laravel Passport for my REST API?",
      "answer": "Use Laravel Sanctum for first-party SPAs, mobile apps, and standard API token authentication because it is lightweight and requires minimal setup. Choose Laravel Passport only when you specifically need a full OAuth2 server with authorization code grants, client credentials grants, or third-party developer applications."
    },
    {
      "question": "Why should I wrap Eloquent models in API Resources instead of returning them directly?",
      "answer": "Returning raw Eloquent models couples your public API contract to your internal database schema and risks leaking sensitive columns. API Resources act as a dedicated transformation layer that keeps JSON payloads predictable, formats timestamps and decimals consistently, and allows internal schema refactoring without breaking API clients."
    },
    {
      "question": "How should I version a Laravel REST API for long-term clients?",
      "answer": "URI prefix versioning such as /api/v1/products paired with namespaced controllers (App\\Http\\Controllers\\Api\\V1) and versioned resources is the most straightforward approach for most teams. It makes routing, documentation, caching, and gradual client migration explicit and easy to reason about."
    }
  ]
}
---

Modern business platforms rarely live inside a single monolithic web interface. Mobile apps, single-page frontends, accounting integrations, and third-party partner systems all rely on well-structured HTTP APIs to read and mutate data safely. Laravel remains one of the most productive frameworks for building these backends because its routing, Eloquent ORM, validation layer, token authentication, and testing utilities work together with minimal boilerplate.

This **Laravel REST API tutorial** walks through building a clean, production-oriented Product Inventory API from scratch. Every code example targets **Laravel 11 and Laravel 12 running on PHP 8.2+**, using the streamlined application structure introduced in Laravel 11 (`bootstrap/app.php`) and `php artisan install:api` with **Laravel Sanctum**. If you are comparing backend stacks across ecosystems, you can also explore our companion walkthroughs on [building business applications with Django](/insights/tutorials/building-business-applications-with-django/) and [using Elixir and Phoenix for scalable backend systems](/insights/tutorials/elixir-phoenix-scalable-backend-systems/).

## What Makes a REST API Reliable in Production?

Representational State Transfer (REST) is an architectural style built around resources, standard HTTP verbs, stateless requests, and meaningful status codes. In day-to-day engineering, a dependable REST API follows a few practical rules:

- **Resource-oriented URIs:** Endpoints represent nouns (`/api/v1/products`) rather than RPC-style action verbs (`/api/createProduct`).
- **Predictable HTTP semantics:** `GET` retrieves resources without side effects, `POST` creates new records (`201 Created`), `PUT` or `PATCH` updates existing ones (`200 OK`), and `DELETE` removes them (`204 No Content`).
- **Stateless authentication:** Every protected request carries its own credentials—such as a Bearer token—so servers do not depend on sticky sessions.
- **Consistent contracts:** Both success payloads and error responses follow a documented JSON structure so mobile and web clients can parse them defensively.

When designing APIs that sit in front of core operational databases, clarity at the boundary matters just as much as internal business logic. That same separation of concerns underpins [designing scalable business management systems](/insights/software-architecture/designing-scalable-business-management-systems/).

## Setting Up Laravel 11/12 and Installing API Support

Make sure PHP 8.2+, Composer, and either PostgreSQL or MySQL are available in your local environment. Start by creating a fresh Laravel project and enabling the API stack:

```bash
composer create-project laravel/laravel inventory-api
cd inventory-api
php artisan install:api
```

In Laravel 11 and 12, `php artisan install:api` performs three essential tasks automatically:

1. Installs `laravel/sanctum` and publishes the `personal_access_tokens` database migration.
2. Creates `routes/api.php` and wires it into `bootstrap/app.php` with the `/api` URI prefix.
3. Prompts you to run database migrations once your database credentials are configured.

### Configuring the Database Connection

Before running migrations, configure `.env` for PostgreSQL or MySQL rather than relying on the default local SQLite file if you intend to mirror a multi-user production environment. For PostgreSQL:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=inventory_api
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password
```

Ensure the `inventory_api` database exists, then run the base migrations:

```bash
php artisan migrate
```

## Creating the Product Migration and Eloquent Model

Next, generate a `Product` model along with its migration and model factory (which we will use in automated tests):

```bash
php artisan make:model Product -mf
```

Open the generated migration in `database/migrations/*_create_products_table.php` and define explicit column types, constraints, and indexes. Notice that monetary amounts use `decimal` rather than floating-point types to avoid rounding drift, and `sku` receives a unique index:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table): void {
            $table->id();
            $table->string('sku', 64)->unique();
            $table->string('name', 180);
            $table->text('description')->nullable();
            $table->decimal('unit_price', 12, 2);
            $table->unsignedInteger('stock_quantity')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['is_active', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
```

Run `php artisan migrate` to create the `products` table.

### Defining the Eloquent Model with `$fillable` and `casts()`

In Laravel 11 and 12, type casts are defined via the `casts()` method on the model. Explicitly listing `$fillable` attributes protects your application against mass assignment vulnerabilities by rejecting unexpected fields from request payloads:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'sku',
        'name',
        'description',
        'unit_price',
        'stock_quantity',
        'is_active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'unit_price' => 'decimal:2',
            'stock_quantity' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
```

For extra safety during local development and testing, you can also enable `Model::preventSilentlyDiscardingAttributes(! app()->isProduction())` in `AppServiceProvider::boot()` so attempts to fill unguarded attributes raise an exception immediately.

## Validating Requests with Form Request Classes

Keeping validation rules out of controllers makes endpoints easier to test and reuse. Generate dedicated Form Request classes for creating and updating products:

```bash
php artisan make:request Api/V1/StoreProductRequest
php artisan make:request Api/V1/UpdateProductRequest
```

In `app/Http/Requests/Api/V1/StoreProductRequest.php`, validate every incoming field strictly and normalize input where helpful:

```php
<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('sku')) {
            $this->merge([
                'sku' => strtoupper(trim((string) $this->input('sku'))),
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'sku' => ['required', 'string', 'max:64', 'unique:products,sku'],
            'name' => ['required', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:2000'],
            'unit_price' => ['required', 'numeric', 'min:0', 'max:9999999999.99'],
            'stock_quantity' => ['required', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
```

For `UpdateProductRequest`, use `sometimes` on fields for partial `PATCH` updates and ignore the current product record when checking SKU uniqueness via `Rule::unique('products', 'sku')->ignore($this->route('product'))`. Whenever validation fails on an API request (`Accept: application/json`), Laravel automatically responds with `422 Unprocessable Content` and field-level error messages—detailed further in the [Laravel Validation Documentation](https://laravel.com/docs/11.x/validation).

## Transforming Responses with Eloquent API Resources

Never return raw Eloquent models directly from a production API. Doing so leaks internal column names and makes database refactors risky. Instead, generate an API Resource:

```bash
php artisan make:resource Api/V1/ProductResource
```

Define an explicit JSON contract in `app/Http/Resources/Api/V1/ProductResource.php`:

```php
<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Product */
class ProductResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'sku' => $this->sku,
            'name' => $this->name,
            'description' => $this->description,
            'unit_price' => (string) $this->unit_price,
            'stock_quantity' => $this->stock_quantity,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
```

Returning `unit_price` as a formatted decimal string prevents JavaScript clients from introducing binary floating-point precision artifacts on large currency figures. See the [Laravel Eloquent API Resources documentation](https://laravel.com/docs/11.x/eloquent-resources) for conditional attributes and relationship loading via `whenLoaded()`.

## Building the RESTful API Controller

Generate a versioned API controller without HTML form methods (`create`/`edit`):

```bash
php artisan make:controller Api/V1/ProductController --api --model=Product
```

Implement clean CRUD actions with pagination, route model binding, and strict status codes:

```php
<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreProductRequest;
use App\Http\Requests\Api\V1\UpdateProductRequest;
use App\Http\Resources\Api\V1\ProductResource;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class ProductController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min(max($request->integer('per_page', 15), 1), 100);

        $products = Product::query()
            ->when($request->boolean('only_active'), fn ($query) => $query->where('is_active', true))
            ->latest('id')
            ->paginate($perPage);

        return ProductResource::collection($products);
    }

    public function store(StoreProductRequest $request): JsonResponse
    {
        $product = Product::create($request->validated());

        return (new ProductResource($product))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(Product $product): ProductResource
    {
        return new ProductResource($product);
    }

    public function update(UpdateProductRequest $request, Product $product): ProductResource
    {
        $product->update($request->validated());

        return new ProductResource($product->refresh());
    }

    public function destroy(Product $product): Response
    {
        $product->delete();

        return response()->noContent();
    }
}
```

Bounding `per_page` between `1` and `100` prevents clients from accidentally—or maliciously—requesting tens of thousands of rows in a single HTTP request.

## Token Authentication with Laravel Sanctum

To authenticate API clients, add the `Laravel\Sanctum\HasApiTokens` trait to `App\Models\User`. Then create a focused `AuthTokenController` to issue and revoke personal access tokens:

```php
<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthTokenController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'device_name' => ['required', 'string', 'max:100'],
        ]);

        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $token = $user->createToken(
            $credentials['device_name'],
            ['products:read', 'products:write'],
            now()->addDays(7)
        )->plainTextToken;

        return response()->json([
            'token_type' => 'Bearer',
            'access_token' => $token,
            'expires_in_days' => 7,
        ], Response::HTTP_CREATED);
    }

    public function destroy(Request $request): Response
    {
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }
}
```

Passing explicit token abilities (`products:read`, `products:write`) and an expiration timestamp (`now()->addDays(7)`) follows the principle of least privilege, as documented in the [Laravel Sanctum Guide](https://laravel.com/docs/11.x/sanctum).

## Defining Versioned Routes in `routes/api.php`

Keep your route file clean by grouping versioned endpoints under a `/v1` prefix and attaching Sanctum authentication and rate limiting middleware:

```php
<?php

use App\Http\Controllers\Api\V1\AuthTokenController;
use App\Http\Controllers\Api\V1\ProductController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::post('/auth/tokens', [AuthTokenController::class, 'store'])
        ->middleware('throttle:10,1');

    Route::middleware(['auth:sanctum', 'throttle:api'])->group(function (): void {
        Route::delete('/auth/tokens/current', [AuthTokenController::class, 'destroy']);
        Route::apiResource('products', ProductController::class);
    });
});
```

Configure the named `api` rate limiter inside `App\Providers\AppServiceProvider::boot()`:

```php
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});
```

## Consistent JSON Error Handling in `bootstrap/app.php`

One common pitfall in Laravel APIs is accidentally returning an HTML error page when a client forgets to send the `Accept: application/json` header. In Laravel 11 and 12, you can enforce JSON rendering for all `/api/*` routes and standardize `404` responses centrally inside `bootstrap/app.php`:

```php
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        //
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(function (Request $request, Throwable $e): bool {
            return $request->is('api/*') || $request->expectsJson();
        });

        $exceptions->render(function (NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'message' => 'The requested resource could not be found.',
                ], 404);
            }

            return null;
        });
    })->create();
```

You can review additional exception customization hooks in the [Laravel Error Handling documentation](https://laravel.com/docs/11.x/errors).

## Writing Automated Feature Tests

Never ship an API endpoint without automated feature tests covering both happy paths and failure cases. Here is a PHPUnit feature test (`tests/Feature/Api/V1/ProductApiTest.php`) that works out of the box with `php artisan test` (and translates directly to Pest syntax if your team prefers Pest):

```php
<?php

namespace Tests\Feature\Api\V1;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_clients_cannot_access_products(): void
    {
        $this->getJson('/api/v1/products')
            ->assertUnauthorized();
    }

    public function test_authenticated_user_can_create_a_product(): void
    {
        Sanctum::actingAs(User::factory()->create(), ['products:write']);

        $response = $this->postJson('/api/v1/products', [
            'sku' => 'sku-1001',
            'name' => 'Thermal Receipt Printer',
            'description' => '80mm USB and Ethernet POS printer',
            'unit_price' => 1450.50,
            'stock_quantity' => 25,
            'is_active' => true,
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('data.sku', 'SKU-1001')
            ->assertJsonPath('data.unit_price', '1450.50');

        $this->assertDatabaseHas('products', [
            'sku' => 'SKU-1001',
            'stock_quantity' => 25,
        ]);
    }

    public function test_duplicate_sku_returns_validation_error(): void
    {
        Sanctum::actingAs(User::factory()->create(), ['products:write']);
        Product::factory()->create(['sku' => 'SKU-2002']);

        $this->postJson('/api/v1/products', [
            'sku' => 'SKU-2002',
            'name' => 'Barcode Scanner',
            'unit_price' => 450.00,
            'stock_quantity' => 10,
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['sku']);
    }
}
```

## Security Recommendations Beyond Authentication

Authentication alone does not secure a production API. Before exposing endpoints to mobile clients or partner systems, apply these defensive layers:

- **Authorization Policies:** Checking that a user is logged in is not enough in multi-role business software. Create a `ProductPolicy` (`php artisan make:policy ProductPolicy --model=Product`) and enforce role or tenant ownership checks inside Form Request `authorize()` methods or via `Gate::authorize()`.
- **Strict Rate Limiting:** Keep tighter limits on authentication endpoints (`throttle:10,1`) than on standard read routes to blunt credential-stuffing attacks. Review the [Laravel Rate Limiting documentation](https://laravel.com/docs/11.x/routing#rate-limiting) for multi-tier throttling backed by Redis.
- **Explicit CORS Policies:** Configure `config/cors.php` (`php artisan config:publish cors`) to allow only trusted origins, methods, and headers rather than leaving wildcards open alongside credentialed requests.
- **Mass Assignment & Secret Hygiene:** Always pass `$request->validated()`—never `$request->all()`—into `create()` or `update()`, and never return password hashes, tokens, or internal audit columns inside API Resources.

## Production Deployment Considerations

Moving a Laravel API from local development to production requires deliberate operational configuration:

1. **Disable Debug Output:** Set `APP_ENV=production` and `APP_DEBUG=false` so stack traces and environment variables are never exposed in responses.
2. **Cache Framework Artifacts:** Run `php artisan optimize` during deployment to cache configuration, routes, events, and views. Clear and rebuild caches on every release.
3. **Run Behind Nginx + PHP-FPM (or Laravel Octane):** Terminate TLS at your reverse proxy or load balancer, enable HTTP/2, and tune PHP-FPM `pm.max_children` based on available RAM. Use Redis for cache, rate-limiting buckets, and background queues managed by Supervisor.
4. **Monitor Health and Slow Queries:** Expose Laravel's built-in `/up` health check for load balancers, ship structured JSON logs to centralized observability tooling, and index foreign keys and frequent filter columns early.

For complete framework reference material, consult the official [Laravel 11 Documentation](https://laravel.com/docs/11.x).

<!-- Temporarily disabled commercial service & consultation CTA:
If your team needs help architecting a secure Laravel backend, connecting existing business platforms, or auditing an API before launch, explore our [API Development & System Integration](/services/api-development-integration/) and [Full-Stack Web Development](/services/web-development/) services, or [book an engineering consultation](/consultation/) to review your technical requirements.
-->
