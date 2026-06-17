"use strict";
var FreeCameraLogicComponent_1, __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, r = arguments.length,
        o = r < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, h);
    else
        for (var a = t.length - 1; 0 <= a; a--)(e = t[a]) && (o = (r < 3 ? e(o) : 3 < r ? e(i, s, o) : e(i, s)) ||
            o);
    return 3 < r && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FreeCameraLogicComponent = void 0;
const Info_1 = require("../../Core/Common/Info"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    CurveUtils_1 = require("../../Core/Utils/Curve/CurveUtils"),
    DataTableUtil_1 = require("../../Core/Utils/DataTableUtil"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    YAW_MAX = 180,
    PITCH_MAX = 90,
    FOV_MIN = 0,
    FOV_MAX = 170;
let FreeCameraLogicComponent = FreeCameraLogicComponent_1 = class FreeCameraLogicComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ZPr = void 0, this.qne = Vector_1.Vector.Create(), this.jCn = Rotator_1
                .Rotator.Create(), this.cn1 = 0, this.n7i = 0, this.cwr = 0, this.ii1 = 0, this.ri1 = void 0, this
                .oi1 = void 0, this.ZHa = Rotator_1.Rotator.Create(), this.nL1 = Rotator_1.Rotator.Create(), this
                .sL1 = Rotator_1.Rotator.Create(), this.ni1 = !1, this.si1 = 0, this.ai1 = 0, this.E_e = 0, this
                .Usr = Vector_1.Vector.Create(), this.hi1 = Vector_1.Vector.Create(), this.Kxr = Vector_1.Vector
                .Create(), this.LYe = Vector_1.Vector.Create(), this.Bon = Vector_1.Vector.Create(), this.bon =
                Vector_1.Vector.Create(), this.DB1 = Vector_1.Vector.Create(), this.UB1 = Vector_1.Vector.Create(),
                this.Ok1 = Vector_1.Vector.Create(), this.cie = Rotator_1.Rotator.Create(), this.e7o = Quat_1.Quat
                .Create(), this.TLn = Rotator_1.Rotator.Create(), this.k6r = Quat_1.Quat.Create(), this
                .LimitConfigs = new Map
        }
        get Ic() {
            return this.ZPr?.CameraActor
        }
        OnInit() {
            return this.ZPr = this.Entity.GetComponent(325), !0
        }
        InitConfig(t) {
            var i = Info_1.Info.IsMobileInputModel();
            let s = void 0;
            for (const e of t) {
                var h = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(25, e.toString());
                h && (!i && h.PC生效 || i && h.手机生效) && (s = h)
            }
            s && (this.qne.FromUeVector(s.初始位置), this.jCn.FromUeRotator(s.初始旋转), this.LimitConfigs =
                FreeCameraLogicComponent_1.TMapToMap(s.限制), this.cn1 = s.初始FOV, this.ResetToInit())
        }
        ResetToInit(t = 0, i, s) {
            this.ApplyCameraBlend(this.qne, this.jCn, 0, t, i, this.cn1, s)
        }
        ReceiveCameraInput(t, i, s, h, e, r, o = 0, a, _ = !1) {
            this.HandleCameraInput(t, i, s, h, e, r, o, a, _)
        }
        HandleCameraInput(t, i, s, h, e, r, o, a, _ = !1, n) {
            1 === this.n7i && this.li1();
            var c = this.Ic,
                C = c?.CameraComponent;
            c?.IsValid() && C?.IsValid() ? (this.ZHa.Quaternion(this.e7o), (t.IsMoveBySelf ? this.e7o : (this.TLn
                    .DeepCopy(this.ZHa), this.TLn.Pitch = 0, this.TLn.Quaternion(this.k6r), this.k6r))
                .RotateVector(Vector_1.Vector.ForwardVectorProxy, this.LYe), (i.IsMoveBySelf ? this.e7o : (this
                    .TLn.DeepCopy(this.ZHa), this.TLn.Roll = 0, this.TLn.Quaternion(this.k6r), this.k6r))
                .RotateVector(Vector_1.Vector.RightVectorProxy, this.Bon), (s.IsMoveBySelf ? this.e7o : (this
                    .TLn.DeepCopy(this.ZHa), this.TLn.Yaw = 0, this.TLn.Quaternion(this.k6r), this.k6r))
                .RotateVector(Vector_1.Vector.UpVectorProxy, this.bon), this.LYe.Multiply(t.Distance, this.DB1),
                this.Bon.Multiply(i.Distance, this.UB1), this.bon.Multiply(s.Distance, this.Ok1), this.Kxr
                .Addition(this.DB1, this.hi1), this.hi1.Addition(this.UB1, this.hi1), this.hi1.Addition(this
                    .Ok1, this.hi1), this.cie.Set(h, e, 0), this.cie.AdditionEqual(this.ZHa), c = this.cie, t =
                this.CorrectFOV(this.E_e - r), this.sL1.DeepCopy(c), 0 === o ? (this.CorrectLocation(this.hi1),
                    this.CorrectRotation(c), this.Kxr.DeepCopy(this.hi1), this.ZHa.DeepCopy(c), 0 < t && (C
                        .FieldOfView = t, this.E_e = t), n?.()) : (this.cwr = o, this.ii1 = 0, this.ri1 = a ||
                    CurveUtils_1.CurveUtils.CreateCurve(0), this.si1 = C.FieldOfView, 0 < t && (this.ai1 = t,
                        this.ni1 = !0), i = this.CorrectLocation(this.Kxr), this.CorrectRotation(this.ZHa), this
                    .oi1 = n, this.Usr.DeepCopy(this.Kxr), this.nL1.DeepCopy(this.ZHa), this.n7i = !_ || i ? 1 :
                    0)) : n?.()
        }
        ApplyCameraBlend(i, s, h, e, r, o = -1, a) {
            1 === this.n7i && this.li1();
            var _ = this.Ic,
                n = _?.CameraComponent;
            if (_?.IsValid() && n?.IsValid()) {
                this.ZHa.Quaternion(this.e7o), this.e7o.RotateVector(Vector_1.Vector.ForwardVectorProxy, this.LYe),
                    this.e7o.RotateVector(Vector_1.Vector.RightVectorProxy, this.Bon), this.LYe.Multiply(-h, this
                        .DB1), i.Addition(this.DB1, this.hi1), this.hi1.Addition(this.UB1, this.hi1);
                let t = s;
                void 0 === t && (t = this.jCn);
                _ = 0 < o ? o : this.cn1;
                this.sL1.DeepCopy(t), 0 === e ? (this.Kxr.DeepCopy(this.hi1), this.ZHa.DeepCopy(t), 0 < _ && (n
                    .FieldOfView = _, this.E_e = _), a?.()) : (this.cwr = e, this.ii1 = 0, this.ri1 = r ||
                    CurveUtils_1.CurveUtils.CreateCurve(0), this.si1 = n.FieldOfView, 0 < _ && (this.ai1 = _,
                        this.ni1 = !0), this.oi1 = a, this.Usr.DeepCopy(this.Kxr), this.nL1.DeepCopy(this.ZHa),
                    this.n7i = 1)
            } else a?.()
        }
        li1() {
            this.ai1 = -1, this.ni1 = !1, this.cwr = 0, this.ii1 = 0, this.ri1 = void 0, this.n7i = 0, this.oi1?.(),
                this.oi1 = void 0
        }
        OnAfterTick(t) {
            var i = this.Ic,
                s = i?.CameraComponent;
            i?.IsValid() && s?.IsValid() && (this.ni1 && (s.FieldOfView = this.E_e), i = t * MathUtils_1.MathUtils
                .MillisecondToSecond, this._i1(i), this.Ic?.D_K2_SetActorLocationAndRotation(this.Kxr
                    .ToUeVector(!0), this.ZHa.ToUeRotator(), !1, void 0, !0))
        }
        _i1(t) {
            0 !== this.n7i && (this.ii1 >= this.cwr ? this.li1() : (this.ii1 += t, t = this.ri1.GetCurrentValue(this
                    .ii1 / this.cwr), Vector_1.Vector.Lerp(this.Usr, this.hi1, t, this.Kxr), Rotator_1
                .Rotator.Lerp(this.nL1, this.sL1, t, this.ZHa), this.ni1 && (this.E_e = MathUtils_1
                    .MathUtils.Lerp(this.si1, this.ai1, t))))
        }
        static TMapToMap(i) {
            var s = new Map;
            if (!(i.Num() < 0))
                for (let t = 0; t < i.Num(); t++) {
                    var h = i.GetKey(t);
                    s.set(h, i.Get(h))
                }
            return s
        }
        CorrectLocation(t) {
            let i = !1;
            var s;
            return this.LimitConfigs.has(1) && (s = this.qne.X + this.LimitConfigs.get(1), t.X = Math.min(s, t.X),
                    i = i || t.X === s), this.LimitConfigs.has(2) && (s = this.qne.X + this.LimitConfigs.get(2), t
                    .X = Math.max(s, t.X), i = i || t.X === s), this.LimitConfigs.has(3) && (s = this.qne.Y + this
                    .LimitConfigs.get(3), t.Y = Math.min(s, t.Y), i = i || t.Y === s), this.LimitConfigs.has(4) && (
                    s = this.qne.Y + this.LimitConfigs.get(4), t.Y = Math.max(s, t.Y), i = i || t.Y === s), this
                .LimitConfigs.has(5) && (s = this.qne.Z + this.LimitConfigs.get(5), t.Z = Math.min(s, t.Z), i = i ||
                    t.Z === s), this.LimitConfigs.has(6) && (s = this.qne.Z + this.LimitConfigs.get(6), t.Z = Math
                    .max(s, t.Z), i = i || t.Z === s), i
        }
        CorrectRotation(t) {
            var i = this.LimitConfigs.has(10) ? MathUtils_1.MathUtils.WrapAngle(this.LimitConfigs.get(10)) :
                YAW_MAX,
                s = this.LimitConfigs.has(9) ? MathUtils_1.MathUtils.WrapAngle(this.LimitConfigs.get(9)) : -YAW_MAX,
                s = (t.Yaw = MathUtils_1.MathUtils.Clamp(t.Yaw, s, i), this.LimitConfigs.has(12) ? MathUtils_1
                    .MathUtils.WrapAngle(this.LimitConfigs.get(12)) : PITCH_MAX),
                i = this.LimitConfigs.has(11) ? MathUtils_1.MathUtils.WrapAngle(this.LimitConfigs.get(11)) : -
                PITCH_MAX;
            t.Pitch = MathUtils_1.MathUtils.Clamp(t.Pitch, i, s)
        }
        CorrectFOV(t) {
            var i = this.LimitConfigs.has(7) ? this.LimitConfigs.get(7) : FOV_MIN,
                s = this.LimitConfigs.has(8) ? this.LimitConfigs.get(8) : FOV_MAX;
            return MathUtils_1.MathUtils.Clamp(t, i, s)
        }
    };
FreeCameraLogicComponent = FreeCameraLogicComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(326)],
    FreeCameraLogicComponent), exports.FreeCameraLogicComponent = FreeCameraLogicComponent;
//# sourceMappingURL=FreeCameraLogicComponent.js.map
