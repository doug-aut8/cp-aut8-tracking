import { supabase } from "@/integrations/supabase/client";
import { cachedFetch } from "./queryCache";
import { readCustomerLtv } from "./marketingAggregateRpc";

export async function fetchCustomerLtv() {
  return cachedFetch("customer-ltv|aggregate", () => readCustomerLtv(() => supabase.rpc("mkt_customer_ltv")), 5 * 60_000);
}