import { Button, Closing, P, PageHead } from "@/components/gs/Blocks";
import ServiceCards from "@/components/ServiceCards";
import HomeBrands from "@/components/home/HomeBrands";
import HomeMethod from "@/components/home/HomeMethod";

export default function ServicesClient() {
  return (
    <>
      <PageHead h1="Digital marketing services that work as one system">
        <P>
          Inloop Media brings strategy, creative, tech and growth under one roof for brands across India. Each service below works on its own, but works best together, because one team owns the plan and the results.
        </P>
      </PageHead>

      <section className="bg-[#000000] pb-[100px]">
        <div className="gs-wrap">
          <ServiceCards />
        </div>
      </section>

      <HomeBrands />
      <HomeMethod />

      <Closing title="Not sure where to start?" text="Tell us your goal. After a 48-hour deep dive, we'll recommend the mix of services that gets you there fastest.">
        <Button href="/contact#form">Get a recommendation</Button>
      </Closing>
    </>
  );
}
