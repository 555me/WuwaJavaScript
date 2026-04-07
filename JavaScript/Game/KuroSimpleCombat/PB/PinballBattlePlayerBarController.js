"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattlePlayerBarController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../Global");
class PinballBattlePlayerBarController {
    constructor() {
        this.ytp = void 0, this.ktp = 0, this.qtp = 0, this.Gtp = [], this.tBr = void 0, this.Otp = void 0, this.Ftp = Transform_1.Transform.Create(), this.Ntp = Transform_1.Transform.Create(), this.dYi = Vector_1.Vector.Create(), this.fDe = Vector_1.Vector.Create(), this.Vtp = Vector_1.Vector.Create(), this.Htp = Vector_1.Vector.Create(), this.jio = void 0, this.Etp = 0, this.Itp = 0, this.Ttp = 0, this.jtp = !0, this.$tp = !1, this.Wtp = !1, this.Ktp = !0, this.Qtp = 0
    }
    Init(t, i, s) {
        this.jio = i, this.jtp = 0 === t.Side, this.tBr = new Map, this.ytp = new UE.FName("Dissolve_Dissolve");
        var h = new UE.FName("Dissolve_Smooth"),
            e = (this.Ftp.FromUeTransform(t.GetTransform()), s && this.Ftp.SetLocation(s), t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass()));
        if (e)
            for (let t = 0; t < e.Num(); t++) {
                var r, a, o = e.Get(t),
                    l = o.GetName();
                "Level1" === l || "Level2" === l || "Level3" === l ? (r = Number(l[5]), (a = o.CreateDynamicMaterialInstance(0, o.GetMaterial(0))) && (a.SetScalarParameterValue(this.ytp, 0), a.SetScalarParameterValue(h, 1e5), this.tBr.set(r, a), this.Xtp(o))) : "Bg" === l && o.SetScalarParameterValueOnMaterials(this.ytp, 1)
            }
        var _ = t.K2_GetComponentsByClass(UE.NiagaraComponent.StaticClass());
        if (_)
            for (let t = 0; t < _.Num(); t++) {
                var v = _.Get(t);
                if ("Niagara" === v.GetName()) {
                    this.Otp = v, this.Qtp = v.RelativeLocation.Z;
                    break
                }
            }
        s = i.ShapeWorldDa;
        s && (this.Gtp = [0, s.PowerCollisionCount1, s.PowerCollisionCount2, s.PowerCollisionCount3]), this.Ytp()
    }
    Destroy() {
        this.jio = void 0, this.tBr?.clear(), this.ytp = void 0, this.Otp = void 0
    }
    Update() {
        var t;
        this.jio && (t = this.jio.Combo) !== this.ktp && (this.ktp = t, this.ztp(), 0 !== t ? this.Jtp() : (this.qtp = 0, this.Ytp()))
    }
    Jtp() {
        PinballBattlePlayerBarController.L1r.Start();
        let i = 0;
        for (let t = 1; t < this.Gtp.length; t++) {
            var s = this.Gtp[t],
                h = this.Gtp[t - 1];
            this.ktp >= s ? this.qtp < t && (this.qtp = t, this.tBr?.get(t)?.SetScalarParameterValue(this.ytp, this.Itp)) : this.qtp === t - 1 && (i = Math.min((this.ktp - h) / (s - h), 1), s = this.Etp + i * this.Ttp, this.tBr?.get(t)?.SetScalarParameterValue(this.ytp, s), this.Vtp.Multiply(i, this.Htp), this.Htp.AdditionEqual(this.dYi), this.Htp.Z += this.Qtp, this.Otp?.D_K2_SetWorldLocation(this.Htp.ToUeVector(), !1, void 0, !0))
        }
        i <= 0 || 1 <= i ? this.Ztp(!1) : this.Ztp(!0), PinballBattlePlayerBarController.L1r.Stop()
    }
    Ztp(t) {
        this.Ktp !== t && (this.Ktp = t, this.Otp?.SetHiddenInGame(!t))
    }
    Ytp() {
        if (this.tBr) {
            var t = this.Wtp ? this.Etp : 0;
            for (const i of this.tBr.values()) i.SetScalarParameterValue(this.ytp, t)
        }
        this.Ztp(!1)
    }
    Xtp(t) {
        var i, s, h, e, r, a;
        this.$tp || (this.$tp = !0, this.Ntp.FromUeTransform(t.GetRelativeTransform()), i = this.Ftp.GetLocation(), s = this.Ftp.GetRotation(), (h = this.Ntp.GetLocation()).Z = 0, r = this.Ntp.GetRotation(), e = Quat_1.Quat.Create(), s.Multiply(r, e), r = (0, puerts_1.$ref)(new UE.Vector), UE.KismetSystemLibrary.GetComponentBounds(t, (0, puerts_1.$ref)(new UE.Vector), r, (0, puerts_1.$ref)(0)), t = (0, puerts_1.$unref)(r), r = Vector_1.Vector.Create(-t.X, 0, 0), e.RotateVector(r, r), r.AdditionEqual(i), a = Vector_1.Vector.Create(), s.RotateVector(h, a), r.AdditionEqual(a), t = Vector_1.Vector.Create(t.X, 0, 0), e.RotateVector(t, t), t.AdditionEqual(i), s.RotateVector(h, a), t.AdditionEqual(a), this.jtp ? r.X < t.X && this.eip(r, t) : r.X > t.X && this.eip(r, t), this.dYi = r, (this.fDe = t).Subtraction(r, this.Vtp))
    }
    ztp() {
        var t, i, s, h = Global_1.Global.CharacterController;
        h && !this.Wtp && (this.Wtp = !0, t = (0, puerts_1.$ref)(void 0), Global_1.Global.CharacterController.GetViewportSize(t, (0, puerts_1.$ref)(void 0)), t = (0, puerts_1.$unref)(t), i = (0, puerts_1.$ref)(new UE.Vector2D), UE.GameplayStatics.D_ProjectWorldToScreen(h, this.dYi.ToUeVector(), i), i = (0, puerts_1.$unref)(i), s = (0, puerts_1.$ref)(new UE.Vector2D), UE.GameplayStatics.D_ProjectWorldToScreen(h, this.fDe.ToUeVector(), s), h = (0, puerts_1.$unref)(s), this.jtp ? (this.Etp = i.X / t, this.Itp = h.X / t) : (this.Etp = 1 - i.X / t, this.Itp = 1 - h.X / t), this.Itp < this.Etp && (s = this.Itp, this.Itp = this.Etp, this.Etp = s), this.Ttp = this.Itp - this.Etp)
    }
    eip(t, i) {
        var s = t.X,
            h = t.Y;
        t.X = i.X, t.Y = i.Y, i.X = s, i.Y = h
    }
}(exports.PinballBattlePlayerBarController = PinballBattlePlayerBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdatePlayerBar");
//# sourceMappingURL=PinballBattlePlayerBarController.js.map