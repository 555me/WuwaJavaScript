"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil");
class TsAnimNotifyStateVolumeFogColor extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.MPCObject = void 0, this.ActiveColor = new UE.LinearColor(1, 1, 1, 1), this
            .bUseBlend = !1, this.BlendInDuration = .5, this.BlendOutDuration = .5, this.BlendInCurve = void 0,
            this.BlendOutCurve = void 0, this.OriginalColor = new UE.LinearColor(0, 0, 0, 0), this.BlendPhase =
            "done", this.BlendElapsed = 0, this.BlendOutStartColor = new UE.LinearColor(0, 0, 0, 0)
    }
    Constructor() {
        this.OriginalColor = new UE.LinearColor(0, 0, 0, 0), this.BlendPhase = "done", this.BlendElapsed = 0,
            this.BlendOutStartColor = new UE.LinearColor(0, 0, 0, 0)
    }
    setColor(t, i) {
        UE.KismetMaterialLibrary.SetVectorParameterValue(t, this.MPCObject, FNameUtil_1.FNameUtil
            .GetDynamicFName(TsAnimNotifyStateVolumeFogColor.PARAM_NAME), i)
    }
    sampleAlpha(t, i) {
        return t ? UE.KuroCurveLibrary.GetValue_Float(t, i) : i
    }
    lerpColor(t, i, s) {
        return new UE.LinearColor(t.R + (i.R - t.R) * s, t.G + (i.G - t.G) * s, t.B + (i.B - t.B) * s, t.A + (i
            .A - t.A) * s)
    }
    K2_NotifyBegin(t, i, s) {
        return !!this.MPCObject?.IsValid() && (this.OriginalColor = UE.KismetMaterialLibrary
            .GetVectorParameterValue(t, this.MPCObject, FNameUtil_1.FNameUtil.GetDynamicFName(
                TsAnimNotifyStateVolumeFogColor.PARAM_NAME)), this.bUseBlend ? (this.BlendElapsed = 0, this
                .BlendPhase = 0 < this.BlendInDuration ? "in" : "hold") : (this.setColor(t, this
                .ActiveColor), this.BlendPhase = "done"), !0)
    }
    K2_NotifyTick(t, i, s) {
        if (this.bUseBlend && "done" !== this.BlendPhase) {
            if (!this.MPCObject?.IsValid()) return !1;
            var h;
            this.BlendElapsed += s, "in" === this.BlendPhase ? (s = 0 < this.BlendInDuration ? this
                .BlendInDuration : 1, s = Math.min(this.BlendElapsed / s, 1), h = this.sampleAlpha(this
                    .BlendInCurve, s), this.setColor(t, this.lerpColor(this.OriginalColor, this.ActiveColor,
                    h)), 1 <= s && (this.BlendPhase = "hold", this.BlendElapsed = 0, this.setColor(t, this
                    .ActiveColor))) : "hold" !== this.BlendPhase && "out" === this.BlendPhase && (h = 0 <
                this.BlendOutDuration ? this.BlendOutDuration : 1, s = Math.min(this.BlendElapsed / h, 1),
                h = this.sampleAlpha(this.BlendOutCurve, s), this.setColor(t, this.lerpColor(this
                    .BlendOutStartColor, this.OriginalColor, h)), 1 <= s) && (this.BlendPhase = "done", this
                .setColor(t, this.OriginalColor))
        }
        return !0
    }
    K2_NotifyEnd(t, i) {
        return !!this.MPCObject?.IsValid() && (this.setColor(t, this.OriginalColor), this.BlendPhase = "done", !
            0)
    }
    GetNotifyName() {
        return "体积雾颜色控制通知状态"
    }
}
TsAnimNotifyStateVolumeFogColor.PARAM_NAME = "KuroVolumeColor", exports.default = TsAnimNotifyStateVolumeFogColor;
//# sourceMappingURL=TsAnimNotifyStateVolumeFogColor.js.map
