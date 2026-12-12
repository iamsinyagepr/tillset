import{j as e}from"./app-BkRleZrO.js";import{D as r}from"./DocSection-DYOttzAa.js";import{C as n}from"./Code-B_UyvwHs.js";import{S as s,a as t}from"./sandbox-DuqxSDRf.js";import"./index-Dh-6nFww.js";function l(){return e.jsxs("article",{className:"prose-upskale max-w-2xl",children:[e.jsx(r,{title:"Do you need this?",children:e.jsxs("p",{children:["Only if you are building in React. The raw HTTP API on the previous page works from anything — curl, a mobile app, a different framework — and the SDK is not a separate service or a different contract, just this API pre-wrapped: a typed ",e.jsx("code",{children:"fetch"})," ","client, a guest-first auth context, TanStack Query hooks for the reads, and a hand-rolled SSE reader for order tracking, so a storefront rewrite touches routes and components, not the plumbing underneath."]})}),e.jsxs(r,{title:"Install and configure",children:[e.jsx(n,{language:"bash",children:"npm install @sinyagepr/storefront-sdk"}),e.jsx("p",{children:"One deployment is one store, so it is configured once, before anything renders, with the same two values every deployment already sets — nothing here reads an env var itself."}),e.jsx(n,{language:"tsx",children:`// main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, configureStorefrontSDK } from '@sinyagepr/storefront-sdk';

configureStorefrontSDK({
  apiBaseUrl: import.meta.env.VITE_TENANT_API_URL,
  storeId: import.meta.env.VITE_STORE_ID,
});

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{/* your router / app */}</AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);`}),e.jsxs("p",{children:[e.jsx("code",{children:"configureStorefrontSDK"})," is read lazily, not at import time, so the order the rest of your modules load in does not matter — it only has to run before the first render."]}),e.jsx("p",{children:"To build before you have a business, point it at the sandbox: a read-only instance with a full menu across three stores (see “Try it on the sandbox” in Getting started)."}),e.jsx(n,{language:"bash",children:`# .env
VITE_TENANT_API_URL=${s}
VITE_STORE_ID=${t}`})]}),e.jsxs(r,{title:"Reading the menu and the store",children:[e.jsxs("p",{children:["Query hooks for everything a storefront reads before anybody signs in — pass straight to ",e.jsx("code",{children:"useQuery"}),", no wrapper of your own needed:"]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("code",{children:"storeQuery"})," — this deployment’s own store record."]}),e.jsxs("li",{children:[e.jsx("code",{children:"menuQuery"})," — categories, products and addon groups, nested in one read."]}),e.jsxs("li",{children:[e.jsx("code",{children:"deliveryOptionsQuery"})," — what a customer can pick for fulfilment."]})]}),e.jsx(n,{language:"tsx",children:`import { useQuery } from '@tanstack/react-query';
import { menuQuery, ApiError } from '@sinyagepr/storefront-sdk';

function MenuScreen() {
  const menu = useQuery(menuQuery);

  if (menu.isPending) return <Spinner />;
  if (menu.isError) {
    return <Problem>
      {menu.error instanceof ApiError ? menu.error.message : 'Could not load the menu.'}
    </Problem>;
  }

  return menu.data.categories.map((c) => <CategorySection key={c.id} category={c} />);
}`}),e.jsxs("p",{children:["Every failure the API can return arrives as an ",e.jsx("code",{children:"ApiError"})," ","— ",e.jsx("code",{children:"status"}),", the server’s own ",e.jsx("code",{children:"error"})," ","code, a ",e.jsx("code",{children:"message"})," already written to show a person, and",e.jsx("code",{children:"fields"})," on a 422 validation failure. Checking"," ",e.jsx("code",{children:"instanceof ApiError"})," before reading"," ",e.jsx("code",{children:".message"})," is the one thing worth doing on every catch — anything else (offline, a bug) is a generic ",e.jsx("code",{children:"Error"})," ","instead."]})]}),e.jsxs(r,{title:"A customer's identity",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Guest first, same as the till never asking a walk-in for a password."})," ",e.jsx("code",{children:"AuthProvider"})," mints a guest session the instant nobody is signed in — before your app ever shows a sign-in screen — so browsing and adding to a cart need no account at all. ",e.jsx("code",{children:"useAuth().signUp()"})," only runs at checkout, and it attaches a password to that same guest identity rather than starting a new one, so the cart already built survives."]}),e.jsx(n,{language:"tsx",children:`import { useAuth } from '@sinyagepr/storefront-sdk';

function CheckoutForm() {
  const { user, signUp, signIn } = useAuth();

  async function handleSubmit(email: string, password: string) {
    try {
      await signUp(email, password);
    } catch (err) {
      // Already has a password — this device just hasn't signed in as them.
      await signIn(email, password);
    }
  }
}`}),e.jsxs("p",{children:[e.jsx("code",{children:"useAuth()"})," also returns ",e.jsx("code",{children:"signOut"}),","," ",e.jsx("code",{children:"resendVerification"}),", ",e.jsx("code",{children:"requestPasswordReset"})," ","and ",e.jsx("code",{children:"confirmPasswordReset"}),". The session itself is a flat token cached in ",e.jsx("code",{children:"localStorage"})," — nothing to refresh mid-life the way a Firebase ID token would need, so there is no background timer to configure."]})]}),e.jsxs(r,{title:"Everything else: the api object",children:[e.jsxs("p",{children:["Anything that is an action rather than a read — placing an order, cancelling one, managing saved addresses — is a plain async call on"," ",e.jsx("code",{children:"api"}),", typed end to end:"]}),e.jsx(n,{language:"typescript",children:`import { api, type CreateOrderRequest } from '@sinyagepr/storefront-sdk';

const order = await api.createOrder({
  store_id: storeId,
  customer_name: 'Thandi',
  customer_phone: '+2773…',
  fulfilment_type: 'delivery',
  delivery_address_line1: '12 Rivonia Rd',
  items: [{ product_id, quantity: 2, selections: [{ addon_id, quantity: 1 }] }],
});`}),e.jsxs("p",{children:["Every call that needs a session attaches the cached token itself — there is no header to set by hand. ",e.jsx("code",{children:"api.orders()"}),","," ",e.jsx("code",{children:"api.order(idOrNumber)"}),", ",e.jsx("code",{children:"api.cancelOrder(id)"})," ","and the ",e.jsx("code",{children:"api.*Address*"})," methods cover the rest of an account; wrap a read in ",e.jsx("code",{children:"ordersQuery"}),"/",e.jsx("code",{children:"orderQuery"}),"/",e.jsx("code",{children:"addressesQuery"})," instead if it belongs in a query hook rather than an event handler."]})]}),e.jsxs(r,{title:"Tracking an order live",children:[e.jsxs("p",{children:[e.jsx("code",{children:"subscribeOrderEvents"})," reads the same event stream “Getting started” describes, by hand rather than through the browser’s own ",e.jsx("code",{children:"EventSource"})," — that API cannot send an ",e.jsx("code",{children:"Authorization"})," header, and this route needs one."]}),e.jsx(n,{language:"tsx",children:`import { useEffect } from 'react';
import { subscribeOrderEvents } from '@sinyagepr/storefront-sdk';

useEffect(() => {
  const close = subscribeOrderEvents(orderId, {
    onStatus: (event) => setStatus(event.status),
    onDriverLocation: (event) => setDriverPin(event),
    onError: (err) => console.error('order tracking stream error', err),
  });
  return close;
}, [orderId]);`}),e.jsxs("p",{children:["The current status arrives immediately on connect, then again on every change. The server closes the stream itself once an order reaches a terminal status (",e.jsx("code",{children:"onDone"})," fires) — that is a clean finish, not a dropped connection, so this does not try to reconnect after one."]})]}),e.jsxs(r,{title:"Types",children:[e.jsx("p",{children:"Every request and response shape is exported, so nothing here needs restating by hand in a consuming app. The ones worth knowing by name:"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Catalogue"})," — ",e.jsx("code",{children:"Store"}),", ",e.jsx("code",{children:"Menu"}),", ",e.jsx("code",{children:"MenuCategory"}),", ",e.jsx("code",{children:"MenuProduct"}),","," ",e.jsx("code",{children:"Addon"}),", ",e.jsx("code",{children:"AddonGroup"}),","," ",e.jsx("code",{children:"DeliveryOptions"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Orders"})," — ",e.jsx("code",{children:"CreateOrderRequest"}),","," ",e.jsx("code",{children:"Order"}),", ",e.jsx("code",{children:"OrderItem"}),","," ",e.jsx("code",{children:"OrderStatus"}),", ",e.jsx("code",{children:"OrderEvent"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Account"})," — ",e.jsx("code",{children:"Me"}),", ",e.jsx("code",{children:"Address"}),","," ",e.jsx("code",{children:"SessionIssued"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Envelopes"})," — ",e.jsx("code",{children:"Page<T>"})," for every list response, ",e.jsx("code",{children:"Cents"})," (a plain ",e.jsx("code",{children:"number"}),", named so a price is never mistaken for a count)."]})]}),e.jsxs("p",{children:["All of it is also in your editor’s autocomplete the moment you import from ",e.jsx("code",{children:"@sinyagepr/storefront-sdk"})," — this list is an index, not the source of truth."]})]})]})}export{l as component};
