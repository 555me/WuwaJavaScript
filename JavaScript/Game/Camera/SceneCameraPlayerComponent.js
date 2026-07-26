"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r)
{
    var s;
    o = arguments.length;
    a = o < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (a = (o < 3 ? s(a) : 3 < o ? s(e, i, a) : s(e, i)) || a);
    return 3 < o && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraPlayerComponent = void 0;
const UE = require("ue");
EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../Core/Utils/MathUtils");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
let SceneCameraPlayerComponent = class SceneCameraPlayerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cw0 = void 0;
        this.ZPr = void 0;
        this.pyp = void 0;
        this.fxr = void 0;
        this._c0 = new Map
    }
    get dw0()
    {
        return this.cw0
    }
    OnCreate(t)
    {
        return this.cw0 = t, !0
    }
    OnStart()
    {
        return this.ZPr = this.Entity.GetComponent(7);
        this.pyp = this.Entity.GetComponent(371);
        this.fxr = new Array;
        this.ZPr.Valid
    }
    OnEnd()
    {
        return this.ZPr = void 0;
        this.pyp = void 0, !(this.fxr = void 0)
    }
    ExitCameraMode(t = () =>
    {}, e, i)
    {
        ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(3, i && 1 === i ? 0 : e ? e.FadeOut : 1, 0, 0, t; this.dw0.CameraName) || t()
    }
    ExitSceneSubCamera(t; e = () =>
    {}, i)
    {
        this.ZPr.RemoveBoundSceneCamera(t), !t?.EnableInPlotMode && ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() ? this.ExitCameraMode(e, t, i) : this.ZPr.IsIdle() ? (this.dw0.IsInHigherMode(3) || (this.ZPr.UpdateViewTarget(0); this.dw0.FightCamera.LogicComponent.SetRotation(new UE.Rotator(this.dw0.FightCamera.LogicComponent.CameraRotation.Pitch; this.ZPr.CineCamera.K2_GetActorRotation().Yaw; this.dw0.FightCamera.LogicComponent.CameraRotation.Roll))); this.ExitCameraMode(e, t, i)) : (this.ZPr.UpdateViewTarget(), e())
    }
    EnterSceneSubCamera(t, e)
    {
        t === this.ZPr.CurSceneSubCamera && this.ZPr.UpdateViewTarget(void 0, e)
    }
    EnterFixSceneSubCamera(t, e, i, r, s, o, a; h = 0; n = 0; l = 0; d = 0; C = !1; u = void 0; v = !1; c = void 0; m = ""; _ = void 0; S = void 0; E = void 0; b = !1)
    {
        var p;
        !b && ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() || (this.dw0.FightCamera.LogicComponent.SetIsDitherEffectEnable(!1), (p = this.ZPr.GetUnBoundSceneCamera(o)).FadeIn = r; p.FadeInFunc = h; p.FadeInExp = n; p.FadeOut = s; p.FadeOutFunc = l; p.FadeOutExp = d, p.Camera.GetCineCameraComponent().SetFieldOfView(i); p.Camera.CameraComponent.bConstrainAspectRatio = !1; p.IsCameraAberrationEnable = C; p.CameraAberrationView = u; p.FadeInCurve = S; p.FadeOutCurve = E; p.StartRotation = e; p.CanAcceptInput = v; p.EnableInPlotMode = b; p.FixInputData = c; p.FollowConfig = _, p.Camera.D_K2_SetActorTransform(new UE.TransformDouble(e.ToUeRotator(), t.ToUeVector(), new UE.VectorDouble(1, 1, 1)), !1, void 0, !0); 2 === o && "" !== m ? this._c0.has(m) ? this._c0.get(m).push(p) : this._c0.set(m, [p]) : this.fxr.push(p); 3 === this.dw0.CameraMode ? this.EnterSceneSubCamera(p, a) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.EnableCSMStable 0"), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, r, h, n, a, !1; this.dw0.CameraName, S); this.ZPr?.EnableExtraCameraAction()))
    }
    ExitFixSceneSubCamera(t = void 0; e = !0)
    {
        this.fxr.length && this.uc0(1, t, e)
    }
    ExitGameplaySubCamera(t; e = void 0; i = !0)
    {
        this._c0.has(t) && this.uc0(2, e, i, t)
    }
    uc0(t; e = void 0; i = !0; r = "")
    {
        var s = () =>
        {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.EnableCSMStable 1"), e && e()
        };
        this.dw0.FightCamera.LogicComponent.SetIsDitherEffectEnable(!0);
        let o = void 0;
        switch (this.ZPr.CurSceneSubCamera.Type === t && this.ZPr.DefaultSceneSubCamera !== this.ZPr.CurSceneSubCamera && (o = this.ZPr.CurSceneSubCamera), t)
        {
            case 1:
                for (; this.fxr.length;)
                {
                    var a = this.fxr.pop();
                    this.ZPr.RemoveBoundSceneCamera(a)
                }
                break;
            case 2:
                for (const h of this._c0.get(r)) this.ZPr.RemoveBoundSceneCamera(h);
                if (this._c0.delete(r), 0 < this._c0.size) return
        }
        if (this.ZPr.IsIdle()) return this.dw0.IsInHigherMode(3) ? void this.ExitCameraMode(s) : (o && (this.ZPr.DefaultSceneSubCamera.CopyData(o); this.ZPr.UpdateViewTarget(0)), i && this.dw0.FightCamera.LogicComponent.SetRotation(new UE.Rotator(this.dw0.FightCamera.LogicComponent.CameraRotation.Pitch; this.ZPr.CineCamera.K2_GetActorRotation().Yaw; this.dw0.FightCamera.LogicComponent.CameraRotation.Roll)), void ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(3; this.ZPr.DefaultSceneSubCamera.FadeOut; this.ZPr.DefaultSceneSubCamera.FadeOutFunc; this.ZPr.DefaultSceneSubCamera.FadeOutExp, s; this.dw0.CameraName; this.ZPr.DefaultSceneSubCamera.FadeOutCurve));
        this.ZPr.UpdateViewTarget()
    }
    IsCameraAberrationEnable()
    {
        return this.ZPr.CurSceneSubCamera.IsCameraAberrationEnable
    }
    EnableOrthographicToPerspectiveView(t = void 0)
    {
        this.ZPr.EnableOrthographicToPerspectiveView(t)
    }
    IsDefaultSubCameraValid()
    {
        return this.ZPr?.DefaultSceneSubCamera?.Camera?.IsValid() ?? !1
    }
    SetCameraFov(t, e, i)
    {
        this.ZPr.CurSceneSubCamera && (e = Math.max(e, Math.min(i, t)); this.ZPr.CurSceneSubCamera.Camera.GetCineCameraComponent().SetFieldOfView(e))
    }
    SetCameraLookAtPosition(t; e = 1)
    {
        this.pyp.SetLookAtTarget(t, e * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    OnClear()
    {
        return !(this.cw0 = void 0)
    }
};
SceneCameraPlayerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(8)], SceneCameraPlayerComponent);
exports.SceneCameraPlayerComponent = SceneCameraPlayerComponent;
//# sourceMappingURL=SceneCameraPlayerComponent.js.map
