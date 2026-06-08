# Endpoints da API - Sistema Restaurante

Base URL: http://localhost:3333

## Autenticacao

### POST /users

- Middlewares: validateSchema(createUserSchema)
- Controller: CreateUserController
- Service: CreateUserService
- Objetivo: Criar usuario

Request body:
{
"name": "Joao Silva",
"email": "joao@email.com",
"password": "123456"
}

Resposta 201:
{
"user": {
"id": 1,
"name": "Joao Silva",
"email": "joao@email.com",
"role": "STAFF"
}
}

### POST /login

- Middlewares: validateSchema(authUserSchema)
- Controller: AuthUserController
- Service: AuthUserService
- Objetivo: Autenticar usuario e retornar JWT

Request body:
{
"email": "joao@email.com",
"password": "123456"
}

Resposta 200:
{
"id": 1,
"name": "Joao Silva",
"email": "joao@email.com",
"role": "STAFF",
"token": "jwt-token"
}

### GET /users/me

- Middlewares: isAuthenticated
- Controller: DetailUserController
- Service: DetailUserService
- Objetivo: Retornar usuario autenticado

Headers:
Authorization: Bearer jwt-token

Resposta 200:
{
"id": 1,
"name": "Joao Silva",
"email": "joao@email.com",
"role": "STAFF",
"created_at": "2026-05-15T10:00:00.000Z"
}

## Categorias

### POST /categories

- Middlewares: isAuthenticated, isAdmin, validateSchema(createCategorySchema)
- Controller: CreateCategoryController
- Service: CreateCategoryService
- Objetivo: Criar categoria (somente ADMIN)

Headers:
Authorization: Bearer jwt-token-admin

Request body:
{
"name": "Bebidas"
}

Resposta 201:
{
"id": 1,
"name": "Bebidas",
"created_at": "2026-05-15T10:00:00.000Z"
}

### GET /categories

- Middlewares: isAuthenticated
- Controller: ListCategoryController
- Service: ListCategoryService
- Objetivo: Listar categorias

Headers:
Authorization: Bearer jwt-token

Resposta 200:
[
{
"id": 1,
"name": "Bebidas",
"created_at": "2026-05-15T10:00:00.000Z"
}
]

## Produtos

### POST /products

- Middlewares: isAuthenticated, isAdmin, upload.single("file"), validateSchema(createProductSchema)
- Controller: CreateProductController
- Service: CreateProductService
- Objetivo: Criar produto com upload de imagem

Headers:
Authorization: Bearer jwt-token-admin
Content-Type: multipart/form-data

Form-data:

- name: "Suco Natural"
- price: "1200"
- description: "Laranja sem acucar"
- category_id: "1"
- file: imagem

Resposta 201:
{
"id": 10,
"name": "Suco Natural",
"description": "Laranja sem acucar",
"price": 1200,
"banner": "https://res.cloudinary.com/...",
"created_at": "2026-05-15T10:00:00.000Z"
}

### GET /products

- Middlewares: isAuthenticated, validateSchema(listProductSchema)
- Controller: ListProductController
- Service: ListProductService
- Objetivo: Listar produtos pelo filtro disabled

Headers:
Authorization: Bearer jwt-token

Query params:

- disabled: true ou false (opcional, default false)

Exemplo de chamada:
GET /products?disabled=false

Resposta 200:
[
{
"id": 10,
"name": "Suco Natural",
"description": "Laranja sem acucar",
"price": 1200,
"banner": "https://res.cloudinary.com/...",
"disabled": false,
"category_id": 1,
"created_at": "2026-05-15T10:00:00.000Z"
}
]

### GET /category/:idCategory/products

- Middlewares: isAuthenticated, validateSchema(listProductsByCategorySchema)
- Controller: ListProductsByCategoryController
- Service: ListProductsByCategoryService
- Objetivo: Listar produtos ativos de uma categoria

Headers:
Authorization: Bearer jwt-token

Path params:

- idCategory: numero inteiro

Exemplo de chamada:
GET /category/1/products

Resposta 200:
[
{
"id": 10,
"name": "Suco Natural",
"description": "Laranja sem acucar",
"price": 1200,
"banner": "https://res.cloudinary.com/...",
"disabled": false,
"category_id": 1,
"created_at": "2026-05-15T10:00:00.000Z"
}
]

### DELETE /products/:id

- Middlewares: isAuthenticated, isAdmin, validateSchema(disableProductSchema)
- Controller: DisableProductController
- Service: DisableProductService
- Objetivo: Desabilitar produto (disabled = true)

Headers:
Authorization: Bearer jwt-token-admin

Path params:

- id: numero inteiro

Resposta 204: sem conteudo

### PATCH /products/:id/enable

- Middlewares: isAuthenticated, isAdmin, validateSchema(enableProductSchema)
- Controller: EnableProductController
- Service: EnableProductService
- Objetivo: Habilitar produto (disabled = false)

Headers:
Authorization: Bearer jwt-token-admin

Path params:

- id: numero inteiro

Resposta 204: sem conteudo

## Orders

### GET /orders

- Middlewares: isAuthenticated, validateSchema(listOrderSchema)
- Controller: ListOrderController
- Service: ListOrderService
- Objetivo: Listar pedidos por draft

Headers:
Authorization: Bearer jwt-token

Query params:

- draft: true ou false (opcional, default true)

Exemplos de chamada:
GET /orders
GET /orders?draft=false

Resposta 200:
[
{
"id": 15,
"table": 5,
"status": false,
"draft": true,
"name": "Cliente Balcao",
"user_id": 1,
"created_at": "2026-05-15T10:00:00.000Z"
}
]

### GET /orders/:id

- Middlewares: isAuthenticated, validateSchema(detailOrderSchema)
- Controller: DetailOrderController
- Service: DetailOrderService
- Objetivo: Buscar pedido completo com itens e produto

Headers:
Authorization: Bearer jwt-token

Path params:

- id: numero inteiro

Resposta 200:
{
"id": 15,
"table": 5,
"status": false,
"draft": false,
"name": "Cliente Balcao",
"user_id": 1,
"created_at": "2026-05-15T10:00:00.000Z",
"items": [
{
"id": 30,
"amount": 2,
"created_at": "2026-05-15T10:00:00.000Z",
"product": {
"id": 10,
"name": "Suco Natural",
"description": "Laranja sem acucar",
"price": 1200,
"banner": "https://res.cloudinary.com/...",
"disabled": false
}
}
]
}

### POST /orders

- Middlewares: isAuthenticated, validateSchema(createOrderSchema)
- Controller: CreateOrderController
- Service: CreateOrderService
- Objetivo: Criar pedido

Headers:
Authorization: Bearer jwt-token

Request body:
{
"table": 5,
"name": "Cliente Balcao"
}

Resposta 201:
{
"id": 15,
"table": 5,
"status": false,
"draft": true,
"name": "Cliente Balcao",
"user_id": 1,
"created_at": "2026-05-15T10:00:00.000Z"
}

### POST /orders/:id/items

- Middlewares: isAuthenticated, validateSchema(addItemOrderSchema)
- Controller: AddItemOrderController
- Service: AddItemOrderService
- Objetivo: Adicionar item ao pedido

Headers:
Authorization: Bearer jwt-token

Path params:

- id: numero inteiro

Request body:
{
"product_id": 10,
"amount": 2
}

Resposta 201:
{
"id": 30,
"amount": 2,
"order_id": 15,
"product_id": 10,
"created_at": "2026-05-15T10:00:00.000Z"
}

### DELETE /orders/items/:item_id

- Middlewares: isAuthenticated, validateSchema(removeItemOrderSchema)
- Controller: RemoveItemOrderController
- Service: RemoveItemOrderService
- Objetivo: Remover item de pedido

Headers:
Authorization: Bearer jwt-token

Path params:

- item_id: numero inteiro

Resposta 204: sem conteudo

### PATCH /orders/:id/send

- Middlewares: isAuthenticated, validateSchema(sendOrderSchema)
- Controller: SendOrderController
- Service: SendOrderService
- Objetivo: Enviar pedido para preparo (draft = false)

Headers:
Authorization: Bearer jwt-token

Path params:

- id: numero inteiro

Resposta 200:
{
"id": 15,
"draft": false,
"status": false
}

### PATCH /orders/:id/finish

- Middlewares: isAuthenticated, validateSchema(finishOrderSchema)
- Controller: FinishOrderController
- Service: FinishOrderService
- Objetivo: Finalizar pedido (status = true)

Headers:
Authorization: Bearer jwt-token

Path params:

- id: numero inteiro

Resposta 200:
{
"id": 15,
"draft": false,
"status": true
}

### DELETE /orders/:id

- Middlewares: isAuthenticated, validateSchema(deleteOrderSchema)
- Controller: DeleteOrderController
- Service: DeleteOrderService
- Objetivo: Deletar pedido

Headers:
Authorization: Bearer jwt-token

Path params:

- id: numero inteiro

Resposta 204: sem conteudo

Observacao de integridade:

- A relacao order_items.order_id usa onDelete: Cascade.
- Ao deletar uma order, os itens associados em order_items tambem sao removidos.
