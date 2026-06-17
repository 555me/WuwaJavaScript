"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAspectTransformView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PlotAspectTransformView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xRf = !1, this.Rld = void 0, this.wld = void 0, this.BRf = 0, this.kRf = 0,
            this.cwr = 0, this.r1t = 0, this.Ist = 0, this.qte = 0, this.Pld = !1, this.LDe = void 0, this
            .qRf = !1, this.B7 = void 0, this.J_ = t => {
                this.r1t > this.cwr ? (this.qRf ? ControllerHolder_1.ControllerHolder.PlotController
                    .RemoveAspectTransformView() : this.Hide(), this.B7?.()) : (this.r1t += t, this.qte +=
                    t * this.Ist, this.Pld ? (this.Rld?.SetStretchRight(this.qte), this.wld?.SetStretchLeft(
                        this.qte)) : (this.Rld?.SetStretchTop(this.qte), this.wld?.SetStretchBottom(this
                        .qte)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[Aspect] OnTick", [
                        "Duration", this.r1t
                    ], ["BlendTime", this.cwr]))
            }, this.ORf = () => {
                var t, i;
                this.xRf && (t = this.RootItem.GetWidth(), i = this.RootItem.GetHeight(), this.kRf = t / i, this
                    .xRf = !1, this.Ald())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        this.Rld = this.GetTexture(0), this.Rld?.SetUIActive(!1), this.Rld?.SetAlpha(1), this.wld = this
            .GetTexture(1), this.wld?.SetUIActive(!1), this.wld?.SetAlpha(1), this.GetRootItem()
            .GetRenderCanvas()
            .bPostTickUpdate = !0, this.GetRootItem()
            .SetRaycastTarget(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged,
                this.ORf)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.ORf)
    }
    OnBeforeShow() {}
    OnAfterShow() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[Aspect] OnAfterShow")
    }
    OnBeforeHide() {
        this.LDe && (TickSystem_1.TickSystem.Remove(this.LDe.Id), this.LDe = void 0)
    }
    EnableAutoBlendOut(t) {
        this.cwr = t, this.BRf = this.RootItem.GetWidth() / this.RootItem.GetHeight(), this.xRf = !0
    }
    ManualBlendOut(t, i, s, h = !0) {
        this.cwr = t, this.B7 = s, this.qRf = h, this.BRf = i, this.kRf = this.RootItem.GetWidth() / this
            .RootItem.GetHeight(), this.Ald()
    }
    SetAspectRatio(t) {
        this.Rld?.SetUIActive(!0), this.wld?.SetUIActive(!0), this.Rld?.SetStretchRight(0), this.wld
            ?.SetStretchRight(0), this.Rld?.SetStretchLeft(0), this.wld?.SetStretchLeft(0), this.Rld
            ?.SetStretchTop(0), this.wld?.SetStretchTop(0), this.Rld?.SetStretchBottom(0), this.wld
            ?.SetStretchBottom(0);
        var i, s = this.RootItem.GetWidth(),
            h = this.RootItem.GetHeight();
        t < s / h ? (this.Rld?.SetStretchRight(i = s / 2 + h * t / 2), this.wld?.SetStretchLeft(i)) : (this.Rld
                ?.SetStretchTop(i = h / 2 + s / t / 2), this.wld?.SetStretchBottom(i)), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Plot", 26, "[Aspect] SetAspectRatio", ["Ratio", t])
    }
    Ald() {
        this.Rld?.SetUIActive(!0), this.wld?.SetUIActive(!0), this.Rld?.SetStretchRight(0), this.wld
            ?.SetStretchRight(0), this.Rld?.SetStretchLeft(0), this.wld?.SetStretchLeft(0), this.Rld
            ?.SetStretchTop(0), this.wld?.SetStretchTop(0), this.Rld?.SetStretchBottom(0), this.wld
            ?.SetStretchBottom(0);
        var t, i, s = this.RootItem.GetWidth(),
            h = this.RootItem.GetHeight();
        this.BRf < this.kRf ? (this.Pld = !0, t = h * this.BRf, this.Rld?.SetStretchRight(i = s / 2 + t / 2),
                this.wld?.SetStretchLeft(i), this.Ist = (s - t) / 2 / this.cwr, this.qte = i) : (this.Pld = !1,
                t = s / this.BRf, this.Rld?.SetStretchTop(i = h / 2 + t / 2), this.wld?.SetStretchBottom(i),
                this.Ist = (h - t) / 2 / this.cwr, this.qte = i), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Plot", 26, "[Aspect] 过渡宽高比", ["BeforeRatio", this.BRf], ["AfterRatio", this.kRf]), this.LDe =
            TickSystem_1.TickSystem.Add(this.J_, "PlotAspectTransformView")
    }
}
exports.PlotAspectTransformView = PlotAspectTransformView;
//# sourceMappingURL=PlotAspectTransformView.js.map
