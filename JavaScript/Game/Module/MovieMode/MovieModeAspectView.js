"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovieModeAspectView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    MovieModeDefine_1 = require("./MovieModeDefine");
class MovieModeAspectView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.WI = !1, this.Rld = void 0, this.wld = void 0, this.Lld = MovieModeDefine_1.MOVIE_MODE_ASPECT_RATIO, this.cwr = 0, this.r1t = 0, this.Ist = 0, this.qte = 0, this.W1f = 0, this.Pld = !1, this.LDe = -1, this.a1e = !0, this.Q1f = void 0, this.K1f = 0, this.X1f = 0, this.Y1f = {
            IsFadeIn: this.a1e,
            IsWidthBlend: this.Pld,
            Offset: 0,
            Progress: 0
        }, this.z1f = 0, this.J_ = t => {
            this.r1t >= this.cwr ? this.yDe() : (this.r1t += t, this.qte += t * this.Ist, this.qte = this.a1e ? Math.max(this.qte, this.W1f) : Math.min(this.qte, this.W1f), this.J1f(this.qte), this.Y1f.IsFadeIn = this.a1e, this.Y1f.IsWidthBlend = this.Pld, this.Y1f.Offset = this.Pld ? this.K1f - this.qte : this.X1f - this.qte, this.Y1f.Progress = this.Y1f.Offset / this.z1f, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate, this.Y1f))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        this.Rld = this.GetTexture(0), this.Rld?.SetUIActive(!1), this.Rld?.SetAlpha(1), this.wld = this.GetTexture(1), this.wld?.SetUIActive(!1), this.wld?.SetAlpha(1), this.GetRootItem().GetRenderCanvas().bPostTickUpdate = !0, this.GetRootItem().SetRaycastTarget(!1)
    }
    OnBeforeDestroy() {
        this.Q1f?.SetResult(), this.S0t()
    }
    async Fade(t, i) {
        this.WI = !0, this.cwr = i, this.a1e = t, this.Q1f = new CustomPromise_1.CustomPromise, this.Ald(), await this.Q1f.Promise
    }
    FadeReverse() {
        this.a1e = !this.a1e, this.Ist = -this.Ist, this.r1t = this.cwr - this.r1t;
        var t = this.Pld ? this.K1f : this.X1f,
            i = this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld;
        this.W1f = this.a1e ? t / 2 + i / 2 : t
    }
    yDe() {
        this.Q1f?.SetResult(), this.S0t()
    }
    S0t() {
        ControllerHolder_1.ControllerHolder.MovieModeController.RemoveTick(this.LDe), this.LDe = -1
    }
    Ald() {
        var t, i;
        this.WI && (this.WI = !1, t = this.OpenParam, this.Rld?.SetUIActive(!t.IsBanAdaptation), this.wld?.SetUIActive(!t.IsBanAdaptation), this.K1f = this.RootItem.GetWidth(), this.X1f = this.RootItem.GetHeight(), t = this.K1f / this.X1f, this.Pld = this.Lld < t, this.Y1f.IsWidthBlend = this.Pld, t = this.Pld ? this.K1f : this.X1f, i = this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld, this.e_f(t, t / 2 + i / 2), this.r1t = 0, this.LDe = ControllerHolder_1.ControllerHolder.MovieModeController.AddTick(this.J_), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MovieMode", 87, "进出电影模式，更新黑边", ["uiWidth", this.K1f], ["uiHeight", this.X1f], ["isFadeIn", this.a1e], ["currentValue", this.qte], ["targetValue", this.W1f])
    }
    e_f(t, i) {
        this.qte = this.a1e ? t : i, this.W1f = this.a1e ? i : t, this.z1f = Math.abs(this.W1f - this.qte), this.Ist = (this.W1f - this.qte) / this.cwr, this.J1f(this.qte)
    }
    J1f(t) {
        this.Pld ? (this.Rld?.SetStretchRight(t), this.wld?.SetStretchLeft(t), this.Rld?.SetStretchTop(0), this.wld?.SetStretchBottom(0)) : (this.Rld?.SetStretchTop(t), this.wld?.SetStretchBottom(t), this.Rld?.SetStretchRight(0), this.wld?.SetStretchLeft(0))
    }
    GetAspectOffset() {
        return this.Y1f
    }
    UpdateTransform() {
        this.K1f = this.RootItem.GetWidth(), this.X1f = this.RootItem.GetHeight();
        var t = this.K1f / this.X1f,
            t = (this.Pld = this.Lld < t, this.Y1f.IsWidthBlend = this.Pld, this.Pld ? this.K1f : this.X1f),
            i = t / 2 + (this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld) / 2,
            s = this.a1e ? t : i,
            i = this.a1e ? i : t,
            t = MathUtils_1.MathUtils.Clamp(this.r1t / this.cwr, 0, 1);
        this.qte = s + (i - s) * t, this.W1f = i, this.z1f = Math.abs(i - s), this.Ist = (i - s) / this.cwr, this.J1f(this.qte), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "屏幕分辨率有改变，更新黑边", ["uiWidth", this.K1f], ["uiHeight", this.X1f], ["isFadeIn", this.a1e], ["currentValue", this.qte], ["targetValue", this.W1f])
    }
}
exports.MovieModeAspectView = MovieModeAspectView;
//# sourceMappingURL=MovieModeAspectView.js.map