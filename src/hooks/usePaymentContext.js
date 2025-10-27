import { useWalletClient } from "wagmi";
import { useCallback } from "react";
import axios from "axios";
import { withPaymentInterceptor, decodeXPaymentResponse } from "x402-axios";

export function usePaymentContext() {
  const { data: walletClient, isError, isLoading } = useWalletClient();

  const createSession = useCallback(async () => {
    if (!walletClient || !walletClient.account) {
      throw new Error("Please connect your wallet to continue");
    }
    if (isError) {
      throw new Error("Wallet connection error");
    }
    if (isLoading) {
      throw new Error("Wallet is loading, please wait");
    }

    try {
      const baseClient = axios.create({
        baseURL: "https://payments.vistara.dev",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const apiClient = withPaymentInterceptor(baseClient, walletClient);
      const response = await apiClient.post("/api/payment", { 
        amount: "$0.99",
        description: "NFT Generation - Image + Metadata + IPFS Storage",
        productId: "nft-generation-single"
      });

      const paymentResponse = response.config.headers["X-PAYMENT"];
      if (!paymentResponse) {
        throw new Error("Payment response is missing");
      }

      const decoded = decodeXPaymentResponse(paymentResponse);
      console.log(`Payment successful: ${JSON.stringify(decoded)}`);
      
      return decoded;
    } catch (error) {
      console.error("Payment failed:", error);
      throw new Error(`Payment failed: ${error.message}`);
    }
  }, [walletClient, isError, isLoading]);

  return { createSession };
}