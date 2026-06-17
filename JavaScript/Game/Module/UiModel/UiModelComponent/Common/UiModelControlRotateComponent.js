"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, o = arguments.length,
        r = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var a = t.length - 1; 0 <= a; a--)(e = t[a]) && (r = (o < 3 ? e(r) : 3 < o ? e(i, s, r) : e(i, s)) ||
            r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModelControlRotateComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiModelControlRotateComponent = class UiModelControlRotateComponent extends UiModelComponentBase_1
    .UiModelComponentBase {
        constructor() {
            super(...arguments), this.n$t = void 0, this.Zw0 = void 0, this.eb0 = void 0, this.hwe = void 0, this
                .tb0 = void 0, this.eUo = -0, this.tUo = -0, this.oUo = -0, this.rUo = -0, this.ib0 = -0, this
                .rb0 = -0, this.ob0 = -0, this.nb0 = -0, this.sb0 = "", this.ab0 = 0, this.aBr = !1
        }
        OnInit() {
            this.n$t = this.Owner.CheckGetComponent(1), this.Zw0 = this.Owner.CheckGetComponent(44), this.hwe =
                Rotator_1.Rotator.Create(), this.tb0 = Rotator_1.Rotator.Create(), this.hb0(), this.hwe?.DeepCopy(
                    this.tb0)
        }
        InitDataByConfig(t) {
            this.InitData(t.旋转中轴, t.旋转偏移, t.倍化手柄输入倍率, t.移动端旋转输入倍率, t.模型Yaw灵敏度系数, t.模型Pitch灵敏度系数, t.Yaw限制Min, t
                .Yaw限制Max, t.Pitch限制Min, t.Pitch限制Max)
        }
        InitData(t, i, s, h, e, o, r, a, n, l) {
            this.sb0 = t, this.ab0 = i, this.eUo = s, this.tUo = h, this.oUo = e, this.rUo = o, this.ib0 = r, this
                .rb0 = a, this.ob0 = n, this.nb0 = l
        }
        Activate() {
            this.lb0(), this.hb0(), this.hwe?.DeepCopy(this.tb0), this.NeedTick = !0, this._b0()
        }
        Deactivate() {
            this.NeedTick = !1
        }
        OnTick(t) {
            this.HandleAxisInput(t), this.FPr(), this.LUo(), this._b0()
        }
        SetIsRotatePlus(t) {
            this.aBr = t
        }
        ub0() {
            return this.sb0 ? this.eb0 ?? this.n$t?.GetActor() : this.n$t?.GetActor()
        }
        lb0() {
            this.sb0 ? this.eb0 = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil
                .GetDynamicFName(this.sb0), 1) ?? void 0 : this.eb0 = void 0
        }
        hb0() {
            var t = this.ub0();
            t && this.tb0 && (this.tb0.FromUeRotator(t.K2_GetActorRotation()), this.tb0.Yaw += this.ab0)
        }
        SyncRotatorFromActor() {
            var t = this.n$t?.GetActor();
            t && this.hwe && this.hwe.FromUeRotator(t.K2_GetActorRotation())
        }
        ResumeFromCurrentActorRotation() {
            this.SyncRotatorFromActor(), this.NeedTick = !0
        }
        HandleAxisInput(t) {
            var i;
            let s = this.Zw0?.GetAxisInput(1) ?? 0,
                h = this.Zw0?.GetAxisInput(0) ?? 0;
            MathUtils_1.MathUtils.IsNearlyZero(s) && MathUtils_1.MathUtils.IsNearlyZero(h) || (i = this.aBr ? 1 : -
                1, s *= i, h *= i, Info_1.Info.IsInGamepad() ? (s *= this.eUo, h *= this.eUo) : Info_1.Info
                .IsInTouch() && (s *= this.tUo, h *= this.tUo), s = s * this.oUo * t, h = h * this.rUo * t, !
                MathUtils_1.MathUtils.IsNearlyZero(s) && this.hwe && (this.hwe.Yaw += s), !MathUtils_1.MathUtils
                .IsNearlyZero(h) && this.hwe && (this.hwe.Pitch += h))
        }
        FPr() {
            if (this.hwe && this.tb0) {
                let t = Rotator_1.Rotator.NormalizeAxis(this.hwe.Yaw - this.tb0.Yaw);
                Math.abs(this.ib0) + Math.abs(this.rb0) < 360 && (t = MathUtils_1.MathUtils.Clamp(t, this.ib0, this
                    .rb0)), this.hwe.Yaw = this.tb0.Yaw + t
            }
        }
        LUo() {
            var t;
            this.hwe && this.tb0 && (t = Rotator_1.Rotator.NormalizeAxis(this.hwe.Pitch - this.tb0.Pitch), t =
                MathUtils_1.MathUtils.Clamp(t, this.ob0, this.nb0), this.hwe.Pitch = this.tb0.Pitch + t)
        }
        _b0() {
            var t = this.n$t?.GetActor();
            t && this.hwe && t.K2_SetActorRotation(this.hwe.ToUeRotator(), !1)
        }
    };
UiModelControlRotateComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(43)],
    UiModelControlRotateComponent), exports.UiModelControlRotateComponent = UiModelControlRotateComponent;
//# sourceMappingURL=UiModelControlRotateComponent.js.map
