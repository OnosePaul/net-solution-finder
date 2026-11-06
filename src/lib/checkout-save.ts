/** Complete customer-facing effects only after the persistence boundary succeeds. */
export async function saveCheckoutOrder(save: () => Promise<boolean>, confirmed: () => void): Promise<boolean> {
  try {
    const saved = await save();
    if (!saved) return false;
  } catch {
    return false;
  }
  confirmed();
  return true;
}