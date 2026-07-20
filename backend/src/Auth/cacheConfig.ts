// config/cache.ts

import NodeCache from "node-cache";

export const cache = new NodeCache({
    stdTTL: 0,
});


export const clearProductCache = (websiteId: string) => {
    const keys = cache.keys();

    const productKeys = keys.filter(
        (key) =>
            key.startsWith(`public-products:${websiteId}:`) ||
            key.startsWith(`category-products:${websiteId}:`)
    );

    if (productKeys.length > 0) {
        cache.del(productKeys);
    }
};

export const clearWebsiteCache = (websiteId: string) => {
  cache.del(`website:${websiteId}`);
};