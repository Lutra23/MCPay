import { isAddress } from "viem";
import { getNetworkConfig, type UnifiedNetwork } from "../3rd-parties/cdp/wallet/networks.js";

export function isValidEvmAddress(address: string): boolean {
    return isAddress(address);
}

export function isEvmNetwork(network: UnifiedNetwork): boolean {
    return getNetworkConfig(network)?.architecture === "evm";
}
