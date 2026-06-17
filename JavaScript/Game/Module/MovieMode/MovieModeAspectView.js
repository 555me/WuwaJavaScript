"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovieModeAspectView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    MovieModeDefine_1 = require("./MovieModeDefine");
class MovieModeAspectView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.WI = !1, this.Rld = void 0, this.wld = void 0, this
            .Lld = MovieModeDefine_1.MOVIE_MODE_ASPECT_RATIO, this.cwr = 0, this.r1t = 0, this.Ist = 0, this
            .qte = 0, this.W1f = 0, this.Pld = !1, this.LDe = -1, this.a1e = !0, this.Q1f = void 0, this.K1f =
            0, this.X1f = 0, this.Y1f = {
                IsFadeIn: this.a1e,
                IsWidthBlend: this.Pld,
                Offset: 0,
                Progress: 0
            }, this.z1f = 0, this.Ayp = [UiLayerType_1.ELayerType.HUD, UiLayerType_1.ELayerType.Normal,
                UiLayerType_1.ELayerType.Plot, UiLayerType_1.ELayerType.BattleFloat, UiLayerType_1.ELayerType
                .Pop, UiLayerType_1.ELayerType.Float
            ], this.Uyp = void 0, this.XBp = !1, this.Dyp = new Map, this.J_ = t => {
                this.r1t >= this.cwr ? this.yDe() : (this.r1t += t, this.qte += t * this.Ist, this.qte = this
                    .a1e ? Math.max(this.qte, this.W1f) : Math.min(this.qte, this.W1f), this.J1f(this.qte),
                    this.Y1f.IsFadeIn = this.a1e, this.Y1f.IsWidthBlend = this.Pld, this.Y1f.Offset = this
                    .Pld ? this.K1f - this.qte : this.X1f - this.qte, this.Y1f.Progress = this.Y1f.Offset /
                    this.z1f, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .MovieModeAspectOffsetUpdate, this.Y1f))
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
            .SetRaycastTarget(!1), this.Uyp = this.OpenParam.AdaptUiLayers ?? this.Ayp, Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("MovieMode", 87, "设置适配的UI层级", ["AdaptUiLayers", this.Uyp.map(t => UiLayerType_1
                .ELayerType[t])]), this.XBp = this.OpenParam.IsBanAdaptation ?? !1, this.xyp()
    }
    OnBeforeDestroy() {
        this.Q1f?.SetResult(), this.S0t(), this.Byp(!0), this.kyp(!1)
    }
    async Fade(t, i) {
        this.WI = !0, this.cwr = i, this.a1e = t, this.Q1f = new CustomPromise_1.CustomPromise, this.Ald(), this
            .Byp(!1), await this.Q1f.Promise, this.kyp(t), this.Byp(!0)
    }
    FadeReverse() {
        this.a1e = !this.a1e, this.Ist = -this.Ist, this.r1t = this.cwr - this.r1t;
        var t = this.Pld ? this.K1f : this.X1f,
            i = this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld;
        this.W1f = this.a1e ? t / 2 + i / 2 : t
    }
    yDe() {
        this.Q1f?.SetResult(), this.S0t(), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87,
            "电影模式黑边设置完成")
    }
    S0t() {
        ControllerHolder_1.ControllerHolder.MovieModeController.RemoveTick(this.LDe), this.LDe = -1
    }
    Ald() {
        var t, i;
        this.WI && (this.WI = !1, this.Rld?.SetUIActive(!this.XBp), this.wld?.SetUIActive(!this.XBp), this.K1f =
            UiLayer_1.UiLayer.UiRootItem.GetWidth(), this.X1f = UiLayer_1.UiLayer.UiRootItem.GetHeight(),
            t = this.K1f / this.X1f, this.Pld = this.Lld < t, this.Y1f.IsWidthBlend = this.Pld, t = this
            .Pld ? this.K1f : this.X1f, i = this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld, this.e_f(
                t, t / 2 + i / 2), this.r1t = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87,
                "进出电影模式，更新黑边", ["uiWidth", this.K1f], ["uiHeight", this.X1f], ["isFadeIn", this.a1e], [
                    "currentValue", this.qte
                ], ["targetValue", this.W1f], ["BlendTime", this.cwr]), this.cwr <= 0 ? (this.qte = this
                .W1f, this.J1f(this.qte), this.Y1f.IsFadeIn = this.a1e, this.Y1f.IsWidthBlend = this.Pld,
                this.Y1f.Offset = this.Pld ? this.K1f - this.qte : this.X1f - this.qte, this.Y1f.Progress =
                1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate, this
                    .Y1f), this.yDe()) : this.LDe = ControllerHolder_1.ControllerHolder.MovieModeController
            .AddTick(this.J_))
    }
    e_f(t, i) {
        this.qte = this.a1e ? t : i, this.W1f = this.a1e ? i : t, this.z1f = Math.abs(this.W1f - this.qte), this
            .Ist = (this.W1f - this.qte) / this.cwr, this.J1f(this.qte)
    }
    J1f(t) {
        this.Pld ? (this.Rld?.SetStretchRight(t), this.wld?.SetStretchLeft(t), this.Rld?.SetStretchTop(0), this
            .wld?.SetStretchBottom(0)) : (this.Rld?.SetStretchTop(t), this.wld?.SetStretchBottom(t), this
            .Rld?.SetStretchRight(0), this.wld?.SetStretchLeft(0))
    }
    kyp(t) {
        if (this.Uyp)
            if (this.XBp) Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "没有黑边,不需要适配UI");
            else {
                const _ = t && this.Pld ? this.K1f - this.qte : 0,
                    n = !t || this.Pld ? 0 : this.X1f - this.qte;
                this.Uyp.forEach(t => {
                    var i, s, h, e, r, o, a = UiLayer_1.UiLayer.GetLayerRootUiItem(t);
                    a ? (o = UiLayer_1.UiLayer.UiRootItem.GetWidth() - 2 * _, s = UiLayer_1.UiLayer
                        .UiRootItem.GetHeight() - 2 * n, i = Vector_1.Vector.Create(UiLayer_1
                            .UiLayer.UiRootItem.RelativeScale3D), r = (0, puerts_1.$ref)(void 0),
                        h = (0, puerts_1.$ref)(void 0), e = (0, puerts_1.$ref)(void 0), UiLayer_1
                        .UiLayer.UiRootItem?.GetCanvasScaler()
                        ?.CalculateAdaptedSizeAndScale(o, s, r, h, e), o = (0, puerts_1.$unref)(r),
                        s = (0, puerts_1.$unref)(h), r = (0, puerts_1.$unref)(e), i.MultiplyEqual(
                        r), a.SetAnchorOffset(Vector2D_1.Vector2D.ZeroVector), a.SetWidth(o), a
                        .SetHeight(s), a.SetUIItemScale(i.ToUeVectorOld()), h = a.GetStretchTop(),
                        e = a.GetStretchBottom(), r = a.GetStretchLeft(), o = a.GetStretchRight(), a
                        .SetStretchTop(h + (this.Dyp.get(t)
                            ?.StretchTop ?? 0)), a.SetStretchBottom(e + (this.Dyp.get(t)
                            ?.StretchBottom ?? 0)), a.SetStretchLeft(r + (this.Dyp.get(t)
                            ?.StretchLeft ?? 0)), a.SetStretchRight(o + (this.Dyp.get(t)
                            ?.StretchRight ?? 0))) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "MovieMode", 87, "获取UI层失败", ["layer", UiLayerType_1.ELayerType[t]])
                })
            }
    }
    Byp(i) {
        this.Uyp && !this.OpenParam.IsIgnoreUiLayerVisible && this.Uyp.forEach(t => {
            UiLayer_1.UiLayer.GetLayerRootUiItem(t)
                ?.SetUIActive(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "设置UI层可见状态",
                    ["layer", UiLayerType_1.ELayerType[t]], ["bVisible", i])
        })
    }
    xyp() {
        this.Uyp && this.Uyp.forEach(t => {
            var i = UiLayer_1.UiLayer.GetLayerRootUiItem(t),
                s = i?.GetStretchLeft() ?? 0,
                h = i?.GetStretchRight() ?? 0,
                e = i?.GetStretchTop() ?? 0,
                i = i?.GetStretchBottom() ?? 0;
            this.Dyp.set(t, {
                StretchLeft: s,
                StretchRight: h,
                StretchTop: e,
                StretchBottom: i
            }), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87, "保存UI层安全区信息", ["layer",
                UiLayerType_1.ELayerType[t]
            ], ["stretchLeft", s], ["stretchRight", h], ["stretchTop", e], ["stretchBottom", i])
        })
    }
    GetAspectOffset() {
        return this.Y1f
    }
    UpdateTransform() {
        this.K1f = UiLayer_1.UiLayer.UiRootItem.GetWidth(), this.X1f = UiLayer_1.UiLayer.UiRootItem.GetHeight();
        var t = this.K1f / this.X1f,
            t = (this.Pld = this.Lld < t, this.Y1f.IsWidthBlend = this.Pld, this.Pld ? this.K1f : this.X1f),
            i = t / 2 + (this.Pld ? this.X1f * this.Lld : this.K1f / this.Lld) / 2,
            s = this.a1e ? t : i,
            i = this.a1e ? i : t,
            t = MathUtils_1.MathUtils.Clamp(this.r1t / this.cwr, 0, 1);
        this.qte = s + (i - s) * t, this.W1f = i, this.z1f = Math.abs(i - s), this.Ist = (i - s) / this.cwr,
            this.J1f(this.qte), this.kyp(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("MovieMode", 87,
                "屏幕分辨率有改变，更新黑边", ["uiWidth", this.K1f], ["uiHeight", this.X1f], ["isFadeIn", this.a1e], [
                    "currentValue", this.qte
                ], ["targetValue", this.W1f])
    }
}
exports.MovieModeAspectView = MovieModeAspectView;
//# sourceMappingURL=MovieModeAspectView.js.map
