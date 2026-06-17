"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r) {
    var s, a = arguments.length,
        o = a < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (o = (a < 3 ? s(o) : 3 < a ? s(e, i, o) : s(e, i)) ||
            o);
    return 3 < a && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneCameraPlayerComponent = void 0;
const UE = require("ue"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
let SceneCameraPlayerComponent = class SceneCameraPlayerComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.xL0 = void 0, this.ZPr = void 0, this.pyp = void 0, this.fxr = void 0, this
            .rc0 = new Map
    }
    get BL0() {
        return this.xL0
    }
    OnCreate(t) {
        return this.xL0 = t, !0
    }
    OnStart() {
        return this.ZPr = this.Entity.GetComponent(7), this.pyp = this.Entity.GetComponent(369), this.fxr =
            new Array, this.ZPr.Valid
    }
    OnEnd() {
        return this.ZPr = void 0, this.pyp = void 0, !(this.fxr = void 0)
    }
    ExitCameraMode(t = () => {}, e, i) {
        ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(3, i && 1 === i ? 0 : e ? e
            .FadeOut : 1, 0, 0, t, this.BL0.CameraName) || t()
    }
    ExitSceneSubCamera(t, e = () => {}, i) {
        this.ZPr.RemoveBoundSceneCamera(t), ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() ? this
            .ExitCameraMode(e, t, i) : this.ZPr.IsIdle() ? (this.BL0.IsInHigherMode(3) || (this.ZPr
                .UpdateViewTarget(0), this.BL0.FightCamera.LogicComponent.SetRotation(new UE.Rotator(this
                    .BL0.FightCamera.LogicComponent.CameraRotation.Pitch, this.ZPr.CineCamera
                    .K2_GetActorRotation()
                    .Yaw, this.BL0.FightCamera.LogicComponent.CameraRotation.Roll))), this.ExitCameraMode(e,
                t, i)) : (this.ZPr.UpdateViewTarget(), e())
    }
    EnterSceneSubCamera(t) {
        t === this.ZPr.CurSceneSubCamera && this.ZPr.UpdateViewTarget()
    }
    EnterFixSceneSubCamera(t, e, i, r, s, a, o, h = 0, n = 0, l = 0, d = 0, C = !1, u = void 0, c = !1, v = void 0,
        m = "") {
        var _;
        ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() || (this.BL0.FightCamera.LogicComponent
            .SetIsDitherEffectEnable(!1), (_ = this.ZPr.GetUnBoundSceneCamera(a))
            .FadeIn = r, _.FadeInFunc = h, _.FadeInExp = n, _.FadeOut = s, _.FadeOutFunc = l, _.FadeOutExp =
            d, _.Camera.GetCineCameraComponent()
            .SetFieldOfView(i), _.Camera.CameraComponent.bConstrainAspectRatio = !1, _
            .IsCameraAberrationEnable = C, _.CameraAberrationView = u, _.StartRotation = e, _
            .CanAcceptInput = c, _.FixInputData = v, _.Camera.D_K2_SetActorTransform(new UE.TransformDouble(
                e.ToUeRotator(), t.ToUeVector(), new UE.VectorDouble(1, 1, 1)), !1, void 0, !0), 2 === a &&
            "" !== m ? this.rc0.has(m) ? this.rc0.get(m)
            .push(_) : this.rc0.set(m, [_]) : this.fxr.push(_), 3 === this.BL0.CameraMode ? this
            .EnterSceneSubCamera(_) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                    .World, "r.Shadow.EnableCSMStable 0"), ControllerHolder_1.ControllerHolder
                .CameraController.EnterCameraMode(3, r, h, n, o, !1, this.BL0.CameraName), this.ZPr
                ?.EnableExtraCameraAction()))
    }
    ExitFixSceneSubCamera(t = void 0, e = !0) {
        this.fxr.length && this.oc0(1, t, e)
    }
    ExitGameplaySubCamera(t, e = void 0, i = !0) {
        this.rc0.has(t) && this.oc0(2, e, i, t)
    }
    oc0(t, e = void 0, i = !0, r = "") {
        var s = () => {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Shadow.EnableCSMStable 1"), e && e()
        };
        this.BL0.FightCamera.LogicComponent.SetIsDitherEffectEnable(!0);
        let a = void 0;
        switch (this.ZPr.CurSceneSubCamera.Type === t && this.ZPr.DefaultSceneSubCamera !== this.ZPr
            .CurSceneSubCamera && (a = this.ZPr.CurSceneSubCamera), t) {
            case 1:
                for (; this.fxr.length;) {
                    var o = this.fxr.pop();
                    this.ZPr.RemoveBoundSceneCamera(o)
                }
                break;
            case 2:
                for (const h of this.rc0.get(r)) this.ZPr.RemoveBoundSceneCamera(h);
                if (this.rc0.delete(r), 0 < this.rc0.size) return
        }
        if (this.ZPr.IsIdle()) return this.BL0.IsInHigherMode(3) ? void this.ExitCameraMode(s) : (a && (this.ZPr
                .DefaultSceneSubCamera.CopyData(a), this.ZPr.UpdateViewTarget(0)), i && this.BL0
            .FightCamera.LogicComponent.SetRotation(new UE.Rotator(this.BL0.FightCamera.LogicComponent
                .CameraRotation.Pitch, this.ZPr.CineCamera.K2_GetActorRotation()
                .Yaw, this.BL0.FightCamera.LogicComponent.CameraRotation.Roll)), void ControllerHolder_1
            .ControllerHolder.CameraController.ExitCameraMode(3, this.ZPr.DefaultSceneSubCamera.FadeOut,
                this.ZPr.DefaultSceneSubCamera.FadeOutFunc, this.ZPr.DefaultSceneSubCamera.FadeOutExp,
                s, this.BL0.CameraName));
        this.ZPr.UpdateViewTarget()
    }
    IsCameraAberrationEnable() {
        return this.ZPr.CurSceneSubCamera.IsCameraAberrationEnable
    }
    EnableOrthographicToPerspectiveView(t = void 0) {
        this.ZPr.EnableOrthographicToPerspectiveView(t)
    }
    IsDefaultSubCameraValid() {
        return this.ZPr?.DefaultSceneSubCamera?.Camera?.IsValid() ?? !1
    }
    SetCameraFov(t, e, i) {
        this.ZPr.CurSceneSubCamera && (e = Math.max(e, Math.min(i, t)), this.ZPr.CurSceneSubCamera.Camera
            .GetCineCameraComponent()
            .SetFieldOfView(e))
    }
    SetCameraLookAtPosition(t, e = 1) {
        this.pyp.SetLookAtTarget(t, e * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    OnClear() {
        return !(this.xL0 = void 0)
    }
};
SceneCameraPlayerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(8)], SceneCameraPlayerComponent),
    exports.SceneCameraPlayerComponent = SceneCameraPlayerComponent;
//# sourceMappingURL=SceneCameraPlayerComponent.js.map
