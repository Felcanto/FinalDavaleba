import { Boxes, Database, MonitorSmartphone } from "lucide-react";
import PageHeader from "../../components/PageHeader";

export const metadata = { title: "About" };

const architecture = [
  {
    icon: Boxes,
    title: "Next.js App Router",
    description: "Each page has its own route. A shared layout keeps the header, navigation, and footer consistent as you move between pages.",
  },
  {
    icon: MonitorSmartphone,
    title: "Server and client rendering",
    description: "The home and catalog pages use server-side rendering (SSR) to fetch products on each request. Client-side rendering (CSR) updates search results and filters without another API call.",
  },
  {
    icon: Database,
    title: "REST API and CRUD",
    description: "The catalog reads product records from a REST API. The management panel will add the remaining CRUD operations to create, update, and delete products.",
  },
];

export default function About() {
  return (
    <article className="shell py-14 md:py-20">
      <PageHeader eyebrow="About the project" title="About" accent="TechVault">
        TechVault is a catalog for the gadgets and hardware you own. It brings the details of your setup together so you can look up a part without digging through receipts or product manuals.
      </PageHeader>
      <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
        <section className="panel p-7 lg:col-span-2 lg:p-9">
          <h2 className="text-2xl font-semibold tracking-tight">Key features</h2>
          <ul className="mt-6 list-disc space-y-4 pl-5 leading-relaxed text-muted marker:text-cyan-300">
            <li>Browse featured hardware and filter the catalog by brand.</li>
            <li>Search by name or spec and hide products with missing details.</li>
            <li>A future management panel will let you add and update gear as your setup changes.</li>
          </ul>
        </section>
        <section className="lg:col-span-3">
          <h2 className="text-2xl font-semibold tracking-tight">Architecture</h2>
          <dl className="mt-6 space-y-6">
            {architecture.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <dt className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                  <Icon size={21} className="shrink-0 text-indigo-300" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="mt-2 leading-relaxed text-muted sm:ml-8">{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
