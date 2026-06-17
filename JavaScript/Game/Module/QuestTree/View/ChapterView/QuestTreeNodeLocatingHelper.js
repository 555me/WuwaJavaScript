"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeNodeLocatingHelper = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    UiLayerType_1 = require("../../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../../Ui/UiLayer");
class QuestTreeNodeLocatingHelper {
    constructor(e) {
        this.qUt = e, this.Aae = new UE.Vector(0, 0, 0), this.MoveTweener = void 0
    }
    LocateToNode(i, s = !1, r = !1) {
        if (this.qUt && i) {
            this.qUt.StopMovement();
            var h = this.qUt.GetContent()
                .GetUIItem(),
                a = i.GetLGUISpaceAbsolutePosition(),
                o = h.GetLGUISpaceAbsolutePosition(),
                r = r ? UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Normal) : this.qUt
                .GetRootComponent(),
                U = r.GetWidth(),
                l = r.GetHeight(),
                u = r.GetLGUISpaceAbsolutePosition()
                .X,
                c = r.GetLGUISpaceAbsolutePosition()
                .Y,
                y = h.GetWidth() * h.RelativeScale3D.X,
                L = h.GetHeight() * h.RelativeScale3D.Y,
                _ = u - Math.max(y - U, 0) - r.GetPivot()
                .X * U + h.GetPivot()
                .X * y,
                u = u - r.GetPivot()
                .X * U + h.GetPivot()
                .X * y;
            let e = c + Math.max(L - l, 0) + r.GetPivot()
                .Y * l - h.GetPivot()
                .Y * L,
                t = c + r.GetPivot()
                .Y * l - h.GetPivot()
                .Y * L;
            L < l && (t += .5 * (L - l), e = t);
            y = .5 * l, c = .5 * U - (a.X + (.5 - i.GetPivot()
                .X) * i.GetWidth()) + o.X, r = y - (a.Y + (.5 - i.GetPivot()
                .Y) * i.GetHeight()) + o.Y;
            this.Aae.X = MathUtils_1.MathUtils.Clamp(c, _, u), this.Aae.Y = MathUtils_1.MathUtils.Clamp(r, t, e),
                this.MoveTweener && this.MoveTweener.Kill(), s ? (L = h.GetRelativeTransform()
                    .GetLocation(), l = this.Aae.X - o.X, U = this.Aae.Y - o.Y, L.X += l, L.Y += U, this
                    .MoveTweener = UE.LTweenBPLibrary.LocalPositionTo(h, L, .5, 0)) : h
                .SetLGUISpaceAbsolutePosition(this.Aae)
        }
    }
    Clear() {
        this.MoveTweener && (this.MoveTweener.Kill(), this.MoveTweener = void 0)
    }
}
exports.QuestTreeNodeLocatingHelper = QuestTreeNodeLocatingHelper;
//# sourceMappingURL=QuestTreeNodeLocatingHelper.js.map
