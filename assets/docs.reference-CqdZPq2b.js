import{r as b,j as e,L as y}from"./app-BkRleZrO.js";import{D as h}from"./DocSection-DYOttzAa.js";import{C as d}from"./Code-B_UyvwHs.js";import{r as T}from"./api-routes-BzUFXXiu.js";import"./index-Dh-6nFww.js";const f=T.routes,x=f.filter(s=>s.audience==="customer"),_={public:"No credential needed",requireAuth:"Any signed-in account",requireStoreStaff:"Staff of that shop",requireAdmin:"An administrator",requireSuperuser:"A superuser",requireDriver:"The driver on the order"},S={GET:"text-steel",POST:"text-accent",PUT:"text-accent",PATCH:"text-accent",DELETE:"text-danger"},C={"GET /api/v1/stores":{requestLanguage:"bash",requestCode:"curl -i 'https://<instance-domain>/api/v1/stores?q=grill&limit=20'",responseLanguage:"json",responseCode:`HTTP 200
{
  "data": [
    {
      "id": "9f2c...",
      "name": "Sandton Grill",
      "slug": "sandton-grill",
      "currency": "ZAR",
      "is_open": true,
      "cuisines": ["Grilled Chicken"]
    }
  ],
  "next_cursor": null
}`},"GET /api/v1/stores/{storeID}":{requestLanguage:"bash",requestCode:"curl -i 'https://<instance-domain>/api/v1/stores/sandton-grill'",responseLanguage:"json",responseCode:`HTTP 200
{
  "id": "9f2c...",
  "name": "Sandton Grill",
  "slug": "sandton-grill",
  "currency": "ZAR",
  "status": "active",
  "is_open": true,
  "cuisines": ["Grilled Chicken"],
  "delivery_fee_cents": 2500,
  "min_order_cents": 10000
}`},"GET /api/v1/stores/{storeID}/menu":{requestLanguage:"bash",requestCode:"curl -i 'https://<instance-domain>/api/v1/stores/sandton-grill/menu'",responseLanguage:"json",responseCode:`HTTP 200
{
  "store": { "id": "9f2c...", "name": "Sandton Grill", "currency": "ZAR" },
  "categories": [
    {
      "id": "cat-1",
      "name": "Burgers",
      "products": [
        {
          "id": "prod-1",
          "name": "Classic burger",
          "price_cents": 12000,
          "display_price_cents": 13500,
          "is_available": true,
          "is_available_online": true,
          "addon_groups": []
        }
      ]
    }
  ],
  "uncategorised": []
}`},"GET /api/v1/stores/{storeID}/delivery-options":{requestLanguage:"bash",requestCode:"curl -i 'https://<instance-domain>/api/v1/stores/9f2c0000-0000-4000-8000-000000000000/delivery-options'",responseLanguage:"json",responseCode:`HTTP 200
{
  "mode": "preset",
  "presets": [
    { "id": "preset-1", "store_id": "9f2c...", "place_name": "Sandton CBD", "fee_cents": 2500 }
  ]
}`},"POST /api/v1/auth/guest":{requestLanguage:"bash",requestCode:"curl -i -X POST 'https://<instance-domain>/api/v1/auth/guest'",responseLanguage:"json",responseCode:`HTTP 201
{
  "token": "<session-token>",
  "expires_at": "2026-10-01T12:00:00Z",
  "user": {
    "id": "user-1",
    "is_anonymous": true,
    "email_verified": false
  }
}`},"POST /api/v1/auth/sign-up":{requestLanguage:"bash",requestCode:`curl -i -X POST 'https://<instance-domain>/api/v1/auth/sign-up' \\
  -H 'Content-Type: application/json' \\
  -d '{"email":"person@example.com","password":"<password>","display_name":"Sam"}'`,responseLanguage:"json",responseCode:`HTTP 201
{
  "token": "<session-token>",
  "expires_at": "2026-10-01T12:00:00Z",
  "user": { "id": "user-1", "email": "person@example.com", "is_anonymous": false }
}`},"POST /api/v1/auth/sign-in":{requestLanguage:"bash",requestCode:`curl -i -X POST 'https://<instance-domain>/api/v1/auth/sign-in' \\
  -H 'Content-Type: application/json' \\
  -d '{"email":"person@example.com","password":"<password>"}'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "token": "<session-token>",
  "expires_at": "2026-10-01T12:00:00Z",
  "user": { "id": "user-1", "email": "person@example.com", "is_anonymous": false }
}`},"POST /api/v1/orders/quote":{requestLanguage:"bash",requestCode:`curl -i -X POST 'https://<instance-domain>/api/v1/orders/quote' \\
  -H 'Authorization: Bearer <session-token>' \\
  -H 'Content-Type: application/json' \\
  -d '{"store_id":"9f2c...","items":[{"product_id":"prod-1","quantity":2,"selections":[]}]}'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "currency": "ZAR",
  "items_subtotal_cents": 27000,
  "charges": [],
  "delivery_fee_cents": 2500,
  "total_cents": 29500
}`},"POST /api/v1/orders":{requestLanguage:"bash",requestCode:`curl -i -X POST 'https://<instance-domain>/api/v1/orders' \\
  -H 'Authorization: Bearer <session-token>' \\
  -H 'Content-Type: application/json' \\
  -d '{"store_id":"9f2c...","customer_name":"Sam","customer_phone":"+27123456789","fulfilment_type":"delivery","delivery_address_line1":"12 Rivonia Rd","items":[{"product_id":"prod-1","quantity":2,"selections":[]}]}'`,responseLanguage:"json",responseCode:`HTTP 201
{
  "id": "order-1",
  "order_number": "1042",
  "store_id": "9f2c...",
  "customer_name": "Sam",
  "status": "pending",
  "payment_status": "unpaid",
  "fulfilment_type": "delivery",
  "channel": "app",
  "currency": "ZAR",
  "subtotal_cents": 27000,
  "delivery_fee_cents": 2500,
  "total_cents": 29500
}`},"GET /api/v1/orders":{requestLanguage:"bash",requestCode:`curl -i 'https://<instance-domain>/api/v1/orders?limit=20' \\
  -H 'Authorization: Bearer <session-token>'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "data": [{ "id": "order-1", "order_number": "1042", "status": "pending", "total_cents": 29500 }],
  "next_cursor": null
}`},"GET /api/v1/orders/{orderID}":{requestLanguage:"bash",requestCode:`curl -i 'https://<instance-domain>/api/v1/orders/<order-id-or-number>' \\
  -H 'Authorization: Bearer <session-token>'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "id": "order-1",
  "order_number": "1042",
  "status": "preparing",
  "payment_status": "unpaid",
  "currency": "ZAR",
  "total_cents": 29500,
  "items": [{ "product_name": "Classic burger", "unit_price_cents": 13500, "quantity": 2, "line_total_cents": 27000 }]
}`},"POST /api/v1/orders/{orderID}/cancel":{requestLanguage:"bash",requestCode:`curl -i -X POST 'https://<instance-domain>/api/v1/orders/<order-id>/cancel' \\
  -H 'Authorization: Bearer <session-token>' \\
  -H 'Content-Type: application/json' \\
  -d '{"reason":"Ordered by mistake"}'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "id": "order-1",
  "order_number": "1042",
  "status": "cancelled",
  "cancellation_reason": "Ordered by mistake"
}`},"GET /api/v1/orders/{orderID}/history":{requestLanguage:"bash",requestCode:`curl -i 'https://<instance-domain>/api/v1/orders/<order-id-or-number>/history' \\
  -H 'Authorization: Bearer <session-token>'`,responseLanguage:"json",responseCode:`HTTP 200
{
  "data": [
    { "id": "event-1", "order_id": "order-1", "status": "pending", "created_at": "2026-10-01T10:00:00Z" },
    { "id": "event-2", "order_id": "order-1", "status": "preparing", "created_at": "2026-10-01T10:05:00Z" }
  ]
}`},"GET /api/v1/orders/{orderID}/events":{requestLanguage:"bash",requestCode:`curl -N 'https://<instance-domain>/api/v1/orders/<order-id-or-number>/events' \\
  -H 'Authorization: Bearer <session-token>' \\
  -H 'Accept: text/event-stream'`,responseLanguage:"text",responseCode:`HTTP 200 Content-Type: text/event-stream

event: status
data: {"order_id":"order-1","order_number":"1042","status":"preparing","at":"2026-10-01T10:05:00Z"}

event: driver_location
data: {"order_id":"order-1","driver_id":"driver-1","latitude":-26.1,"longitude":28.0,"at":"2026-10-01T10:10:00Z"}`}},v={addresses:"Address","addon-groups":"AddonGroup",categories:"Category",cuisines:"Cuisine","custom-charges":"CustomCharge","delivery-presets":"StoreDeliveryPreset","device-tokens":"DeviceToken",orders:"Order",payments:"Payment",products:"Product",rides:"Ride",stores:"Store",reviews:"Review"},k={"GET /api/v1/stores":"Searches public stores by text, cuisine, city, availability, or location and returns paginated results.","GET /api/v1/stores/{storeID}":"Returns public details and current availability for one store, using its UUID or slug.","GET /api/v1/stores/{storeID}/menu":"Loads a store’s customer-facing catalogue, including categories, products, and add-on choices.","GET /api/v1/stores/{storeID}/delivery-options":"Returns the store’s delivery pricing mode and any named destinations customers can select.","POST /api/v1/auth/guest":"Creates an anonymous customer identity and returns a bearer token for the guest session.","POST /api/v1/auth/sign-up":"Creates an account or upgrades the current guest identity while preserving its order history.","POST /api/v1/auth/sign-in":"Verifies the supplied credentials and starts an authenticated session.","POST /api/v1/orders/quote":"Prices the current basket without creating an order; the quote is an estimate, not a price lock.","POST /api/v1/orders":"Validates and prices the basket on the server, then creates a customer order.","GET /api/v1/orders":"Lists the signed-in customer’s order history using cursor pagination.","GET /api/v1/orders/{orderID}":"Returns the current status, totals, and item snapshots for an order the caller may view.","POST /api/v1/orders/{orderID}/cancel":"Cancels the customer’s order when its current status still allows cancellation.","GET /api/v1/orders/{orderID}/history":"Returns the saved status-change history for an order as JSON.","GET /api/v1/orders/{orderID}/events":"Streams live order status and driver-location updates using Server-Sent Events."};function q(s){const c=k[`${s.method} ${s.path}`];if(c)return c;const o=s.path.split("/").filter(Boolean),a=o[o.length-1]??s.group,r=(v[a]??v[s.group]??a.replace(/[{}]/g,"").replace(/[-_]/g," ")).toLowerCase();if(a==="events")return`Streams live ${s.group==="orders"?"order":r} updates to the caller.`;if(a==="history")return`Returns the saved ${s.group==="orders"?"order":r} history.`;if(a==="review")return s.method==="GET"?"Returns the review associated with this order.":"Submits a customer review for this order.";const m=!!v[a]&&!a.startsWith("{");switch(s.method){case"GET":return m?`Lists ${r} records available to this caller.`:`Returns the ${r} record identified by the path.`;case"POST":return`Creates or submits ${r} data.`;case"PUT":return`Replaces the configured ${r} set.`;case"PATCH":return`Updates the ${r} resource or one of its settings.`;case"DELETE":return`Removes the ${r} resource or association.`;default:return`Runs the ${s.method} operation for ${r}.`}}function E(s){const c=C[`${s.method} ${s.path}`];if(c)return c;const o=s.path.split("/").filter(Boolean),a=o[0]==="health",l=o[o.length-1]??s.group,r=!!v[l]&&!l.startsWith("{"),m=s.auth.some(j=>j!=="public"),n=["POST","PUT","PATCH","DELETE"].includes(s.method),t=[`curl -i -X ${s.method} 'https://<instance-domain>${s.path}'`];m&&t.push("  -H 'Authorization: Bearer <token>' \\"),n&&(t.push("  -H 'Content-Type: application/json' \\"),t.push("  --data-binary @request.json"));const u=s.method==="GET"&&s.path.endsWith("/events"),g=s.method==="GET"&&s.path.startsWith("/api/v1/auth/"),p=u?"text":g?"html":s.method==="DELETE"?"text":"json",i=u?`event: status
data: {"order_id":"<uuid>","order_number":"<number>","status":"<status>","at":"<RFC3339>"}

event: driver_location
data: {"order_id":"<uuid>","driver_id":"<uuid>","latitude":0,"longitude":0,"at":"<RFC3339>"}`:g?`<!doctype html>
<html><body><h1>Request complete</h1></body></html>`:s.method==="DELETE"?"204 No Content":a?'{"status":"ok"}':s.method==="GET"&&r?'{"data":[{"id":"<uuid>"}],"next_cursor":null}':'{"id":"<uuid>"}';return{requestLanguage:"bash",requestCode:t.join(`
`),responseLanguage:p,responseCode:i}}function D(){const[s,c]=b.useState(""),[o,a]=b.useState(null),l=s.trim().toLowerCase(),r=l?x.filter(n=>n.path.toLowerCase().includes(l)||n.method.toLowerCase()===l):x,m=[...new Set(r.map(n=>n.group))];return e.jsxs("div",{className:"max-w-3xl",children:[e.jsxs("div",{className:"mb-8",children:[e.jsx("h2",{className:"text-2xl font-semibold",children:"API reference"}),e.jsxs("p",{className:"mt-3 leading-relaxed text-steel",children:["The ",x.length," routes a customer app needs — browse, sign in, order, pay, track — read straight from the server’s router (",e.jsx("code",{className:"font-mono text-[13px]",children:T.generated_from}),"). Paths are relative to your instance’s domain."]}),e.jsxs("p",{className:"mt-3 leading-relaxed text-steel",children:["The same routes are an"," ",e.jsx("a",{href:"/tillset/openapi.json",className:"font-semibold text-ink underline underline-offset-4",children:"OpenAPI document"})," ","for Postman, Insomnia or a client generator: paths, methods, path parameters and which calls need a token. It has no body schemas; for typed requests and responses, use the"," ",e.jsx(y,{to:"/docs/sdk",className:"font-semibold text-ink underline underline-offset-4",children:"JS/TS SDK"}),"."]}),e.jsxs("p",{className:"mt-3 leading-relaxed text-steel",children:["Your instance answers ",f.length-x.length," more that are not listed: the till, the kitchen board, rosters, stock, dispatch and the admin console. Those are what the"," ",e.jsx("strong",{className:"font-semibold text-ink",children:"manager app"})," is, and it already does that job on a counter and in a kitchen — building it a second time is not the shortcut it looks like."]})]}),e.jsxs("article",{className:"prose-upskale mb-14 max-w-3xl",children:[e.jsxs(h,{title:"Request flow: browse to delivery",children:[e.jsxs("p",{children:["Every shop has its own API base URL. Replace the placeholder with the hostname assigned to that shop; there is no tenant header to add. JSON requests use ",e.jsx("code",{children:"Content-Type: application/json"}),"."]}),e.jsxs("ol",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Browse publicly."})," List stores, load a store by UUID or slug, and fetch its public menu. These reads do not need a token."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Create a guest identity."})," Call"," ",e.jsx("code",{children:"POST /api/v1/auth/guest"}),". Keep the returned token; guest accounts can build a cart without asking for a password."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Quote the basket."})," Send product IDs, quantities, and selected add-ons to ",e.jsx("code",{children:"POST /api/v1/orders/quote"})," ","with the guest bearer token. The API returns a current estimate."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Place the order."})," Send the customer and fulfilment details to ",e.jsx("code",{children:"POST /api/v1/orders"}),", again with the token. The server reloads prices and validates the selections; it does not trust totals from the quote or client."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Track it."})," Read"," ",e.jsxs("code",{children:["GET /api/v1/orders/","{orderID}"]})," for the current order, ",e.jsxs("code",{children:["GET /api/v1/orders/","{orderID}","/history"]})," for JSON history, or subscribe to"," ",e.jsxs("code",{children:["GET /api/v1/orders/","{orderID}","/events"]})," for live status and driver location updates."]})]}),e.jsx(d,{language:"text",children:`Browser / app                 Tenant API                     Database
     |                             |                               |
     |-- GET /stores ------------>|-- filter + paginate --------->|
     |<-- { data, next_cursor } ---|<------------------------------|
     |-- GET /stores/{id}/menu --->|-- load public catalogue ----->|
     |<-- { store, categories } ---|<------------------------------|
     |-- POST /auth/guest -------->|-- create guest + token ------>|
     |<-- { token, user } ---------|<------------------------------|
     |-- POST /orders/quote ------>|-- price current basket ------>|
     |<-- { total_cents, ... } ----|<------------------------------|
     |-- POST /orders ------------>|-- validate + price + write -->|
     |<-- 201 { order } -----------|<------------------------------|
     |-- GET /orders/{id}/events ->|<== status / driver events ====`}),e.jsxs("p",{children:["A successful JSON response is the resource itself unless the endpoint is a collection. Collections use"," ",e.jsx("code",{children:"{ data: T[], next_cursor: string | null }"}),". The nearby-store search adds a ",e.jsx("code",{children:"search"})," object beside that envelope."]})]}),e.jsx(h,{title:"Shared data types and conventions",children:e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Money:"})," all ",e.jsx("code",{children:"*_cents"})," fields are integer minor units, not decimal currency values. For display, divide by 100 and use the accompanying ISO currency code. Product ",e.jsx("code",{children:"display_price_cents"})," is the customer price; do not substitute ",e.jsx("code",{children:"price_cents"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Identifiers:"})," resource IDs are UUID strings. Store lookup and order lookup also accept their documented slug or order-number forms."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Optional fields:"})," nullable or absent model fields may be omitted from JSON. Treat missing optional values as unknown/not set, not as zero or an empty string."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Dates:"})," timestamps are RFC 3339 / ISO 8601 strings in UTC. Use them as instants, not locale-formatted text."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Pagination:"})," pass ",e.jsx("code",{children:"next_cursor"})," back as the next request’s ",e.jsx("code",{children:"?cursor="}),". Cursors are opaque; stop when the response returns ",e.jsx("code",{children:"null"}),"."]})]})}),e.jsxs(h,{title:"1. Discover stores and menus",children:[e.jsxs("p",{children:["Store and catalogue reads are public. ",e.jsx("code",{children:"GET /stores"})," ","accepts ",e.jsx("code",{children:"q"}),", ",e.jsx("code",{children:"city"}),", repeatable"," ",e.jsx("code",{children:"cuisine"}),", ",e.jsx("code",{children:"is_open"}),","," ",e.jsx("code",{children:"latitude"}),", ",e.jsx("code",{children:"longitude"}),","," ",e.jsx("code",{children:"limit"}),", and ",e.jsx("code",{children:"cursor"}),". A coordinate search includes ",e.jsx("code",{children:"search.radius_km"})," and"," ",e.jsx("code",{children:"search.widened"})," in its response. Stores without coordinates are not returned to customers because they cannot receive a deliverable order."]}),e.jsx(d,{language:"bash",children:`curl 'https://<shop-domain>/api/v1/stores?city=Sandton&limit=20'

{
  "data": [
    {
      "id": "9f2c...",
      "name": "Sandton Grill",
      "slug": "sandton-grill",
      "currency": "ZAR",
      "is_open": true,
      "cuisines": ["Grilled Chicken"]
    }
  ],
  "next_cursor": null
}`}),e.jsxs("p",{children:[e.jsxs("code",{children:["GET /stores/","{storeID}"]})," returns one Store object; the path value may be its UUID or slug."," ",e.jsxs("code",{children:["GET /stores/","{storeID}","/menu"]})," returns the store and its public catalogue in one response. A product includes"," ",e.jsx("code",{children:"price_cents"}),", ",e.jsx("code",{children:"display_price_cents"}),","," ",e.jsx("code",{children:"is_available"}),", and ",e.jsx("code",{children:"is_available_online"}),"; products can contain add-on groups, whose options can themselves contain a child group."]}),e.jsxs("p",{children:["Menu routes accept an optional bearer token. Anonymous callers see the public menu; store staff may request"," ",e.jsx("code",{children:"?include_unlisted=true"})," to include products not sold online. Invalid optional credentials do not block a public read."]})]}),e.jsxs(h,{title:"2. Create a guest session",children:[e.jsxs("p",{children:["Guest creation needs no request body. It returns HTTP"," ",e.jsx("code",{children:"201 Created"})," with a session token and public user record. Send the token on quote, order, and account requests as"," ",e.jsx("code",{children:"Authorization: Bearer <token>"}),". The token is issued by the tenant API and should be treated like a password."]}),e.jsx(d,{language:"bash",children:`curl -X POST https://<shop-domain>/api/v1/auth/guest

{
  "token": "<session-token>",
  "expires_at": "2026-10-01T12:00:00Z",
  "user": {
    "id": "f31a...",
    "is_anonymous": true,
    "email_verified": false,
    "created_at": "2026-10-01T10:00:00Z",
    "updated_at": "2026-10-01T10:00:00Z"
  }
}`}),e.jsx("p",{children:"Signing up later can upgrade the same guest identity, preserving its user ID and associated order history. Protect tokens from logs and URLs, and clear them on sign-out."})]}),e.jsxs(h,{title:"3. Quote and place an order",children:[e.jsxs("p",{children:["Both endpoints require a bearer token, including guest tokens. Send product and add-on IDs plus quantities; never send a line price, subtotal, or total. Add-on selections can be nested using",e.jsx("code",{children:"children"}),". A delivery order needs an address or a delivery preset. When using an inline address, provide"," ",e.jsx("code",{children:"delivery_address_line1"}),"."]}),e.jsx(d,{language:"bash",children:`curl -X POST https://<shop-domain>/api/v1/orders/quote \\
  -H 'Authorization: Bearer <session-token>' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "store_id": "9f2c...",
    "fulfilment_type": "delivery",
    "delivery_latitude": -26.1076,
    "delivery_longitude": 28.0567,
    "items": [{
      "product_id": "b41e...",
      "quantity": 2,
      "selections": [{ "addon_id": "77aa...", "quantity": 1, "children": [] }]
    }]
  }'

{
  "currency": "ZAR",
  "items_subtotal_cents": 24800,
  "charges": [],
  "delivery_fee_cents": 2500,
  "total_cents": 27300
}`}),e.jsxs("p",{children:["Quote is an estimate: order creation independently recalculates every price and charge. A successful create returns HTTP"," ",e.jsx("code",{children:"201 Created"})," and an Order object. App orders begin in"," ",e.jsx("code",{children:"pending"}),"; the store advances the order through its lifecycle."]}),e.jsxs("p",{children:[e.jsxs("code",{children:["GET /orders/","{orderID}"]})," accepts an order UUID or order number and returns the current Order object. Only the customer who placed it or staff of its store can read it; an inaccessible order is reported as ",e.jsx("code",{children:"404"}),"."]})]}),e.jsxs(h,{title:"4. Follow an order",children:[e.jsxs("p",{children:[e.jsxs("code",{children:["GET /orders/","{orderID}","/history"]})," returns a JSON history envelope: ",e.jsx("code",{children:"{ data: OrderEvent[] }"}),". For live updates, ",e.jsxs("code",{children:["GET /orders/","{orderID}","/events"]})," is an authenticated Server-Sent Events (SSE) response. Both routes require a bearer token and the caller must be the customer who placed the order or staff at its store. The stream sends the current status immediately, then changes and driver locations. It sends keep-alive comments while idle and closes on terminal statuses."]}),e.jsx(d,{language:"text",children:`event: status
data: {"order_id":"...","order_number":"1042","status":"preparing","at":"2026-10-01T10:12:00Z"}

event: driver_location
data: {"order_id":"...","driver_id":"...","latitude":-26.1,"longitude":28.0,"at":"2026-10-01T10:19:00Z"}`}),e.jsxs("p",{children:["A status event is a notification, not a complete order snapshot. Re-fetch ",e.jsxs("code",{children:["GET /orders/","{orderID}"]})," when the status changes. The native browser ",e.jsx("code",{children:"EventSource"})," cannot set an Authorization header; use ",e.jsx("code",{children:"fetch"})," with a streaming reader or the documented SDK helper for bearer-authenticated SSE."]})]}),e.jsxs(h,{title:"Errors and status codes",children:[e.jsxs("p",{children:["Errors are JSON objects with a stable machine-readable"," ",e.jsx("code",{children:"error"})," code. Validation failures use"," ",e.jsx("code",{children:"422 Unprocessable Entity"})," and include a field map. Use the HTTP status for broad handling and the error code for application behavior; display the message to users when suitable."]}),e.jsx(d,{language:"json",children:`{
  "error": "validation_failed",
  "message": "one or more fields are invalid",
  "fields": {
    "customer_phone": "is required",
    "delivery_address_line1": "is required for a delivery order"
  }
}`}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"400"})," — malformed path or query parameter."]}),e.jsxs("li",{children:[e.jsx("code",{children:"401"})," — missing, expired, or invalid bearer token."]}),e.jsxs("li",{children:[e.jsx("code",{children:"403"})," — authenticated caller lacks permission."]}),e.jsxs("li",{children:[e.jsx("code",{children:"404"})," — resource not found, or not visible to this caller."]}),e.jsxs("li",{children:[e.jsx("code",{children:"409"})," — conflict, such as an invalid order-state transition."]}),e.jsxs("li",{children:[e.jsx("code",{children:"415"})," — unsupported request content type."]}),e.jsxs("li",{children:[e.jsx("code",{children:"422"})," — field validation or business-rule failure."]}),e.jsxs("li",{children:[e.jsx("code",{children:"503"})," — required server dependency is unavailable."]})]})]})]}),e.jsx("input",{value:s,onChange:n=>c(n.target.value),placeholder:"Filter — orders, POST, stores…",className:"mb-8 w-full rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm outline-none focus:border-steel"}),r.length===0&&e.jsx("p",{className:"text-sm text-steel",children:"Nothing matches that."}),m.map(n=>e.jsxs("section",{className:"mb-10",children:[e.jsx("h3",{className:"mb-3 font-mono text-xs tracking-[0.18em] text-steel uppercase",children:n}),e.jsx("div",{className:"overflow-hidden rounded-xl border border-hairline bg-surface",children:r.filter(t=>t.group===n).map(t=>{const u=`${t.method} ${t.path}`,g=`route-${u.replace(/[^a-zA-Z0-9]+/g,"-")}`,p=o===u,i=E(t),j=i.responseLanguage==="json"?i.responseCode.replace(/^HTTP \d{3}\n/,""):i.responseCode;return e.jsxs("div",{className:"border-b border-hairline last:border-b-0",children:[e.jsxs("button",{type:"button","aria-expanded":p,"aria-controls":g,onClick:()=>a(p?null:u),className:"flex w-full flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-3 text-left hover:bg-canvas",children:[e.jsx("span",{className:`w-16 shrink-0 font-mono text-xs font-medium ${S[t.method]??"text-steel"}`,children:t.method}),e.jsx("code",{className:"font-mono text-[13px] break-all",children:t.path}),e.jsx("span",{className:"ml-auto shrink-0 text-xs text-steel",children:_[t.auth[0]]??t.auth.join(" + ")}),e.jsx("span",{"aria-hidden":"true",className:"w-4 text-right text-steel",children:p?"−":"+"})]}),e.jsx("div",{id:g,hidden:!p,className:"border-t border-hairline bg-canvas/60 px-4 py-4",children:e.jsxs("div",{className:"gap-5",children:[e.jsxs("div",{className:"mb-5",children:[e.jsx("h4",{className:"text-xs font-semibold tracking-wide text-steel uppercase",children:"What it does"}),e.jsx("p",{className:"mt-2 text-sm leading-relaxed text-steel",children:q(t)})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xs font-semibold tracking-wide text-steel uppercase",children:"Request"}),e.jsx("div",{className:"mt-2",children:e.jsx(d,{language:i.requestLanguage,children:i.requestCode})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xs font-semibold tracking-wide text-steel uppercase",children:"Successful response"}),e.jsx("div",{className:"mt-2",children:e.jsx(d,{language:i.responseLanguage,children:j})})]})]})})]},u)})})]},n))]})}export{D as component};
