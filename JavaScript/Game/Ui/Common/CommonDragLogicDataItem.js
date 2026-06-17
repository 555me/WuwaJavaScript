"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonDragLogicDataItem = void 0;
const Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    ConfigManager_1 = require("../../Manager/ConfigManager");
class CommonDragLogicDataItem {
    constructor() {
        this.YCo = void 0, this.Xy = -1, this.$8i = void 0, this.pgo = new Vector2D_1.Vector2D(0, 0), this.vgo =
            new Vector2D_1.Vector2D(0, 0), this.ggo = 0, this.fgo = 0, this.zCo = void 0, this.ZCo = void 0
    }
    SetCurrentData(t) {
        this.$8i = t
    }
    GetCurrentData() {
        return this.$8i
    }
    SetDragComponent(t) {
        this.YCo = t, this.ggo = this.YCo.RootUIComp.Width, this.fgo = this.YCo.RootUIComp.Height
    }
    SetCurrentIndex(t) {
        this.Xy = t
    }
    GetCurrentIndex() {
        return this.Xy
    }
    CheckIfCanDrag() {
        return !0
    }
    CheckIfCurrentDragIndex(t) {
        return !0
    }
    SetCurrentDragIndex(t) {}
    ClearCurrentDragIndex() {}
    GetMiddlePosition() {
        return [this.YCo.RootUIComp.GetLGUISpaceCenterAbsolutePosition()
            .X, this.YCo.RootUIComp.GetLGUISpaceCenterAbsolutePosition()
            .Y
        ]
    }
    CheckIfSelfItem(t) {
        return t === this.Xy
    }
    CheckOverlap(t, e) {
        var r = t.X,
            t = t.Y,
            i = e.X,
            e = e.Y,
            n = this.GetBounceX()
            .X,
            a = this.GetBounceX()
            .Y,
            s = this.GetBounceY()
            .X,
            h = this.GetBounceY()
            .Y;
        return r < a && n < t && i < h && s < e
    }
    GetBounceX() {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionScrollerOffsetX() * ConfigManager_1
            .ConfigManager.PhantomBattleConfig.GetVisionScrollerOffsetXDir(),
            e = this.YCo.RootUIComp,
            r = this.ggo / 2,
            i = e.GetLGUISpaceCenterAbsolutePosition()
            .X - r,
            e = e.GetLGUISpaceCenterAbsolutePosition()
            .X + r;
        return this.pgo.X = i - t, this.pgo.Y = e - t, this.pgo
    }
    GetBounceY() {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionScrollerOffsetY() * ConfigManager_1
            .ConfigManager.PhantomBattleConfig.GetVisionScrollerOffsetYDir(),
            e = this.YCo.RootUIComp,
            r = this.fgo / 2,
            i = e.GetLGUISpaceCenterAbsolutePosition()
            .Y - r,
            e = e.GetLGUISpaceCenterAbsolutePosition()
            .Y + r;
        return this.vgo.X = i - t, this.vgo.Y = e - t, this.vgo
    }
    SetOnUnOverlayCallBack(t) {
        this.ZCo = t
    }
    SetOnOverlayCallBack(t) {
        this.zCo = t
    }
    OnUnOverlay() {
        this.ZCo?.(this.GetCurrentIndex())
    }
    OnOverlay() {
        this.zCo?.(this.GetCurrentIndex())
    }
    GetOverlapIndex(e) {
        var r = e.length;
        if (0 === r) return -1;
        var t = this.GetMiddlePosition();
        let i = e[0].GetCurrentIndex();
        var n = e[0].GetMiddlePosition(),
            a = t[0] * t[0],
            s = t[1] * t[1];
        let h = Math.abs(a - n[0] * n[0]) + Math.abs(s - n[1] * n[1]);
        for (let t = 0; t < r; t++) {
            var n = e[t].GetMiddlePosition(),
                o = Math.abs(a - n[0] * n[0]) + Math.abs(s - n[1] * n[1]);
            h > o && (h = o, i = e[t].GetCurrentIndex())
        }
        return i
    }
    GetClickTime() {
        return 300
    }
}
exports.CommonDragLogicDataItem = CommonDragLogicDataItem;
//# sourceMappingURL=CommonDragLogicDataItem.js.map
