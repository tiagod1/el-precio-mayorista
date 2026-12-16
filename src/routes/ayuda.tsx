import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MessageCircle, ChevronDown } from "lucide-react";
import { Brand } from "@/components/Brand";
import { StoreNotices } from "@/components/catalog-sections";
import { fetchSettings } from "@/lib/catalog";
import { whatsappDigits } from "@/lib/import-rules";

export const Route = createFileRoute("/ayuda")({
  head: () => ({ meta: [
    { title: "Ayuda y contacto | El Precio Mayorista" },
    { name: "description", content: "Cómo armar un pedido, coordinar el reparto, consultar medios de pago y gestionar tus datos en El Precio Mayorista." },
  ] }),
  component: Help,
});

const empresa = "Matria S.A.";
const domicilio = "Av. del Libertador 7734, B1721 ACZ, Provincia de Buenos Aires";

const sections = [
  ["nosotros", "Quiénes somos"],
  ["contacto", "Contacto"],
  ["entregas", "Entregas y pagos"],
  ["preguntas", "Preguntas frecuentes"],
  ["terminos", "Términos y condiciones"],
  ["privacidad", "Política de privacidad"],
] as const;

const questions = [
  ["¿Cómo hago mi primer pedido?", "Buscá por nombre, código o proveedor. Revisá el tamaño del envase y cuántas unidades trae cada presentación. Tocá Agregar, ajustá las cantidades y abrí Ver pedido. Completá tus datos y tocá Enviar pedido por WhatsApp. Revisá el mensaje y envialo en WhatsApp."],
  ["¿Y si todavía no tengo número de cliente?", "Consultá al comercio por WhatsApp antes de completar el carrito. El número identifica tu cuenta comercial y es distinto del código privado para repetir pedidos."],
  ["¿Cómo sé si recibieron el pedido?", "El sitio intenta registrar el pedido antes de abrir WhatsApp. Si no se abre el chat o se corta la conexión, consultá al comercio antes de volver a enviarlo para evitar duplicados. La confirmación la da el equipo."],
  ["¿Cómo repito una compra anterior?", "En Catálogo completo, elegí Repetir pedido. Usá el mismo nombre, teléfono y código de acceso de tu pedido confirmado. Revisá los precios y el stock actuales antes de enviarlo. No compartas tu código."],
  ["¿Qué hago si un artículo ya no está disponible?", "Abrí el carrito y quitá la línea marcada como no disponible con el ícono de la papelera. Podés buscar otra presentación antes de enviar el pedido."],
  ["¿Cómo consulto un cambio o un problema con la entrega?", "Escribinos por el canal de contacto con una referencia del pedido y explicanos qué pasó. Evitá enviar claves, códigos privados o datos de tarjetas."],
] as const;

function Help() {
  const settings = useQuery({ queryKey: ["settings"], queryFn: fetchSettings, staleTime: 60000 });
  const phone = whatsappDigits(settings.data?.whatsapp);
  const valid = /^[1-9]\d{9,14}$/.test(phone);
  const heading = "mb-3 font-display text-xl font-black text-primary sm:text-2xl";
  const section = "scroll-mt-6 border-b py-7 first:pt-0 last:border-b-0";
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-highlight bg-header text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Brand small />
          <a className="inline-flex items-center gap-2 text-sm font-bold hover:underline" href="/"><ArrowLeft size={16} /> Volver al catálogo</a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-12">
        <h1 className="py-7 font-display text-3xl font-black text-primary sm:py-10 sm:text-4xl">Ayuda y contacto</h1>
        <div className="grid items-start gap-7 lg:grid-cols-[15rem_1fr] lg:gap-12">
          <nav aria-label="En esta página" className="flex flex-wrap gap-1 rounded-2xl border bg-card p-2 shadow-card lg:sticky lg:top-5 lg:flex-col">
            {sections.map(([id, label]) => <a key={id} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-primary hover:bg-secondary focus-visible:underline" href={"#" + id}>{label}</a>)}
          </nav>
          <div className="min-w-0 text-base leading-7">
            <section id="nosotros" className={section}>
              <h2 className={heading}>Quiénes somos</h2>
              <p>El Precio Mayorista es el nombre comercial de {empresa} Ayudamos a comercios a organizar su reposición. En este catálogo podés comparar presentaciones, consultar disponibilidad y armar un pedido de almacén, bebidas, limpieza y otros rubros. Coordinamos la entrega por WhatsApp.</p>
            </section>
            <section id="contacto" className={section}>
              <h2 className={heading}>Contacto</h2>
              <address className="mb-4 border-l-4 border-highlight pl-4 not-italic">
                <strong className="block">{empresa}</strong>
                <span>Sucursal en {domicilio}</span>
              </address>
              <p>Para consultar si llegamos a tu zona, resolver dudas sobre un pedido o ejercer tus derechos sobre tus datos, escribinos al WhatsApp del comercio.</p>
              {valid ? <a className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground" href={"https://wa.me/" + phone} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp +{phone}</a>
                : settings.isLoading ? <p role="status">Buscando el número de contacto…</p>
                : <p role="status">El teléfono no está disponible en este momento. <button className="underline" onClick={() => void settings.refetch()}>Volver a consultar</button></p>}
            </section>
            <section id="entregas" className={section}>
              <h2 className={heading}>Entregas y medios de pago</h2>
              <StoreNotices />
              <p className="mt-4">Antes de confirmar, consultá la cobertura, el costo del envío, la fecha disponible y las formas de pago para tu pedido. Los productos identificados como «Solo efectivo» se abonan en efectivo.</p>
            </section>
            <section id="preguntas" className={section}>
              <h2 className={heading}>Preguntas frecuentes</h2>
              <div className="divide-y rounded-2xl border bg-card px-5">
                {questions.map(([q, a]) => <details key={q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-primary">{q}<ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden /></summary>
                  <p className="pb-5">{a}</p>
                </details>)}
              </div>
            </section>
            <section id="terminos" className={section}>
              <h2 className={heading}>Términos y condiciones</h2>
              <div className="space-y-3">
                <p><strong>Datos del comercio.</strong> {empresa} opera este catálogo bajo el nombre El Precio Mayorista. La sucursal está en {domicilio}.</p>
                <p><strong>Uso del catálogo.</strong> El Precio Mayorista permite consultar y solicitar mercadería. Revisá el código, la descripción, la presentación y las cantidades. Si una foto difiere de la descripción, consultanos antes de hacer el pedido.</p>
                <p><strong>Precios y disponibilidad.</strong> Los importes se muestran en pesos argentinos. El stock refleja la última actualización indicada en el catálogo. Al agregar productos al carrito no se reserva mercadería. Si detectás diferencias en el total o en una promoción, contactanos antes de pagar.</p>
                <p><strong>Pedidos y entregas.</strong> Ingresá datos correctos para que podamos contactarte. Al enviar la solicitud se intenta registrar el pedido y se abre WhatsApp. Enviar la solicitud no realiza un cobro automático. Coordiná la confirmación, el pago y la entrega con el comercio.</p>
                <p><strong>Cambios, cancelaciones y reclamos.</strong> Usá nuestro <a className="underline" href="#contacto">canal de contacto</a>. Estas condiciones no limitan los derechos que te reconoce la normativa aplicable.</p>
              </div>
            </section>
            <section id="privacidad" className={section}>
              <h2 className={heading}>Política de privacidad</h2>
              <div className="space-y-4">
                <p><strong>Responsable y contacto.</strong> {empresa} es responsable del tratamiento de los datos personales de las consultas y los pedidos de El Precio Mayorista. El domicilio de la sucursal es {domicilio}. Podés comunicarte con el comercio desde <a href="#contacto" className="underline">Contacto</a>.</p>
                <p><strong>Datos del pedido.</strong> Para navegar no necesitás completar tus datos. Para enviar un pedido solicitamos número de cliente, nombre y apellido, teléfono y domicilio de entrega. Son campos obligatorios para este flujo. Se usan junto con los artículos, cantidades, precios y promociones para registrar la solicitud, coordinar la entrega, atender consultas y permitir repetir pedidos.</p>
                <p><strong>Quién procesa los datos.</strong> El comercio utiliza Vercel para alojar la web y Supabase para gestionar el catálogo y los pedidos. Al pulsar Enviar se intenta registrar la solicitud en Supabase antes de abrir WhatsApp. Al abrir el enlace, los datos del pedido forman parte del mensaje preparado para WhatsApp, incluso si después no lo enviás. Estos servicios pueden procesar información fuera de Argentina.</p>
                <p><strong>En tu dispositivo.</strong> El navegador guarda el carrito, la elección de estadísticas y, cuando se registra el pedido, un código de acceso asociado al nombre y teléfono. Si usás un equipo compartido, guardá tu código en privado y borrá los datos del sitio al terminar. Esto elimina la copia local, no los pedidos registrados por el comercio.</p>
                <p><strong>Estadísticas opcionales.</strong> Si aceptás, Google Analytics usa cookies e identificadores para medir visitas e interacciones. Google puede recibir datos técnicos como dirección IP, navegador, dispositivo y páginas visitadas. Podés rechazar o cambiar tu elección en «Preferencias de cookies», debajo del encabezado del <a href="/" className="underline">catálogo</a>, sin afectar tus pedidos.</p>
                <p><strong>Publicidad.</strong> Si se habilitan anuncios de Google, Google y otros proveedores pueden instalar o leer cookies, usar identificadores, balizas web o direcciones IP para mostrar y medir anuncios. El permiso para estadísticas no autoriza publicidad personalizada. Consultá <a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener noreferrer">cómo utiliza Google estos datos</a> y <a className="underline" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">las preferencias de anuncios</a>.</p>
                <p><strong>Conservación y derechos.</strong> Podés consultar el plazo de conservación y pedir acceso, rectificación, actualización o supresión de datos a través de <a className="underline" href="#contacto">Contacto</a>. Pueden existir obligaciones legales de conservación. La Agencia de Acceso a la Información Pública recibe <a className="underline" href="https://www.argentina.gob.ar/aaip/datospersonales" target="_blank" rel="noopener noreferrer">consultas y reclamos sobre datos personales</a>.</p>
              </div>
            </section>
            <a className="inline-flex items-center gap-2 font-bold text-primary underline" href="/"><ArrowLeft size={18} /> Volver al catálogo</a>
          </div>
        </div>
      </main>
    </div>
  );
}

