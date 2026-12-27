export function analyze(input) {
  const { name, image, properties, seller_fee_basis_points: fee } = input;
  if (
    !name?.trim() ||
    !image?.trim() ||
    !Number.isInteger(fee) ||
    fee < 0 ||
    fee > 10000
  )
    throw Error("Use a name, image and 0–10000 fee basis points");
  const creators = properties?.creators;
  if (!Array.isArray(creators) || !creators.length)
    throw Error("Specify creators");
  const seen = new Set();
  for (const { address, share } of creators) {
    if (
      typeof address !== "string" ||
      !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address) ||
      seen.has(address)
    )
      throw Error("Check creator addresses and duplicates");
    seen.add(address);
    if (!Number.isInteger(share) || share < 1 || share > 100)
      throw Error("Expected integer shares from 1 to 100");
  }
  const total = creators.reduce((n, c) => n + c.share, 0);
  if (total !== 100) throw Error("Shares total " + total + "%. Expected 100%.");
  return { name, image, feePercent: fee / 100, creators };
}
