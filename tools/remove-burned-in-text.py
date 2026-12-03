import sys, cv2, numpy as np

def build_mask(img):
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    H, W = g.shape
    white = ((g > 198).astype(np.uint8)) * 255
    white = cv2.morphologyEx(white, cv2.MORPH_CLOSE,
                             cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(white, 8)
    mask = np.zeros((H, W), np.uint8)
    ring_k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        if area < 120 or area > 0.10 * g.size:       # specks / skies
            continue
        if w > 0.92 * W or h > 0.92 * H:
            continue
        comp = ((lab == i).astype(np.uint8)) * 255
        ring = cv2.dilate(comp, ring_k) - comp
        rv, cv_ = g[ring > 0], g[comp > 0]
        if rv.size == 0:
            continue
        # a glyph is bright and sits inside a markedly darker stroke
        if cv_.mean() - rv.mean() < 55:
            continue
        mask[comp > 0] = 255
    if mask.any():
        # join neighbouring glyphs into solid words, then pad over the stroke
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE,
                                cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25)))
        mask = cv2.dilate(mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    return mask

def clean(path, out, maskout=None):
    img = cv2.imread(path)
    m = build_mask(img)
    cov = (m > 0).mean()
    fixed = cv2.inpaint(img, m, 11, cv2.INPAINT_TELEA)
    soft = cv2.GaussianBlur(fixed, (0, 0), 6)
    a = (cv2.GaussianBlur(m, (0, 0), 7).astype(np.float32) / 255.0)[..., None]
    fixed = (fixed * (1 - a) + soft * a).astype(np.uint8)
    cv2.imwrite(out, fixed)
    if maskout:
        ov = img.copy(); ov[m > 0] = (0, 0, 255)
        cv2.imwrite(maskout, cv2.addWeighted(img, .55, ov, .45, 0))
    return cov

if __name__ == '__main__':
    print(f"{clean(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv)>3 else None):.1%}")
