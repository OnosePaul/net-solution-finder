# WiFiStore.ng — Product Catalogue Improvement SOP

**Version:** 1.1  
**Scope:** Imported product listings, technical specifications, product imagery, SEO content and mobile product-page quality.

## 1. Core rules

1. Preserve existing product URLs, slugs, SKUs, prices, inventory and checkout behaviour unless a change is explicitly authorised.
2. Never invent technical specifications, stock availability, warranty terms or performance claims.
3. Prioritise official manufacturer documentation, followed by reliable distributors and verified vendor information.
4. Use exact-model product images. Do not substitute similar-looking models.
5. Make changes in a separate GitHub branch and pull request.
6. Never merge failing builds or publish unverified changes.

## 2. Product selection

Work in manageable batches of **3–5 products**.

Prioritise products with:
- Generic or incorrect descriptions
- Missing technical specifications
- Poor-quality product images
- Incorrect category-specific guidance
- Important commercial or SEO potential

Record each product's current URL, SKU, price and image before editing.

## 3. Manufacturer research

For every product:

1. Confirm the manufacturer and exact model.
2. Locate the official product page or datasheet.
3. Verify ports, speeds, wireless standards, power requirements, dimensions and compatibility where applicable.
4. Identify regional variants and hardware revisions.
5. Record source URLs internally.

**Rule:** If a specification cannot be verified, omit it or clearly mark it as requiring confirmation.

## 4. Product content improvements

Each listing should contain:

- Accurate product title
- Clear benefit statement
- Original product overview
- What problem it solves
- Who it is for
- Recommended use
- Best for
- Not ideal for
- Technical specifications
- Compatibility information
- Before-you-buy checklist
- Relevant FAQs

Avoid manufacturer marketing exaggerations and generic text that could describe any product.

All content must match the actual product category.

## 5. Product image workflow

1. Search the manufacturer's official media resources.
2. If unavailable, check reputable distributors and vendors.
3. Verify the exact product model visually and through the source listing.
4. Check image resolution and usage permissions.
5. Prefer a clean product photograph without watermarks.
6. Resize and optimize to WebP where suitable, targeting approximately 100–200 KB without sacrificing important details.
7. Store the optimized image with the website's assets.
8. Verify that the image renders correctly on desktop and mobile.

**Never use an unverified external image URL as a permanent replacement.**

If a suitable image is unavailable, retain the existing image and record the issue for later resolution.

### 5.1 Uploading an actual product image through GitHub's Git API

Use this when the exact-model photograph is available locally but the GitHub connector cannot upload binary files through its normal text-file operations. This workflow was validated for the Paxvision SC001AW in PR #16.

1. Confirm the photograph belongs to the exact model and that its use is authorised. Keep the original intact.
2. Resize/crop without altering the product identity, export a web-optimised WebP, and inspect the output. Aim for the 100–200 KB target where practical; do not sacrifice legibility merely to meet a size target.
3. Base64-encode the **actual WebP file bytes** (not the file path, a data URL, or the text of a preview). Check that decoding reproduces a valid WebP and record the expected file size or checksum.
4. On a feature branch, call GitHub's **Create Blob** API with `encoding: "base64"` and the complete encoded image. Record the returned blob SHA. Never truncate the encoded payload or substitute a placeholder.
5. Read the current branch commit and its tree SHA. Call **Create Tree** with `base_tree_sha` and a blob entry such as `{ path: "public/products/<model>.webp", mode: "100644", type: "blob", sha: "<blob SHA>" }`.
6. Call **Create Commit** with the new tree SHA and the current branch commit as its parent; then **Update Ref** for that feature branch using its expected previous head SHA. Do not force-push.
7. Update the product catalogue record to point to `/products/<model>.webp`. Commit the reference change on the same branch. Check the actual product component's image field conventions first.
8. Confirm the GitHub tree contains the asset and the product record points to the same path. Run the build on the **latest** branch head, review the pull request, and merge only after checks pass.
9. After deployment, inspect the **public-domain** product URL on mobile and desktop; verify the real photograph, model, title, price, SKU and purchase flow. A Lovable preview or successful merge alone is insufficient.

**Important:** This is a fallback for binary uploads, not a reason to replace existing working asset-upload methods. If a blob was created but the image is missing or corrupt, stop before merging and recheck the original file bytes, base64 completeness, blob/tree SHA and catalogue path. Do not publish a placeholder or silently use another model's image.

## 6. Product-page quality assurance

Check the following before approving a batch:

- Product title and specifications match the exact model.
- Best-for and recommended-use content is specific.
- No unrelated category guidance appears.
- Prices and SKUs remain unchanged.
- Add to cart and Buy now behave consistently.
- Product images load correctly.
- WhatsApp controls do not obstruct important content.
- Mobile and desktop layouts remain readable.
- Internal links and structured product data remain valid.

## 7. GitHub workflow

1. Create a branch from the latest `main`.
2. Apply only the intended batch changes.
3. Add or update regression tests.
4. Open a pull request describing the products and changes.
5. Run automated tests and the production build.
6. Investigate and fix any failures.
7. Review the changes and preview.
8. Merge only after all required checks pass.

Never use an older successful build as evidence that the latest commit passes.

## 8. Deployment

A successful GitHub merge is **not** confirmation of production deployment.

After merging:

1. Confirm the changes appear in Lovable.
2. Check the affected product pages.
3. Publish only when authorised.
4. Verify the live pages after deployment.
5. Check that product URLs and purchasing workflows still work.

## 9. Completion report

Every batch must end with a concise report containing:

| Field | Required information |
|---|---|
| Products | Names and models updated |
| Research | Manufacturer sources verified |
| Content | Improvements completed |
| Images | Replaced, retained or pending |
| Data integrity | URLs, SKUs and prices preserved |
| Tests | Passed, failed or pending |
| GitHub | PR number and merge status |
| Deployment | Preview, published or pending |
| Outstanding issues | Unresolved risks and next actions |

## 10. Definition of done

A product improvement is complete only when its information is verified, relevant tests pass, the page has been visually checked, and the changes are merged.

A production release is complete only after publication and live-site verification.

**Operating principle: Verify → Improve → Test → Review → Merge → Publish → Verify.**
