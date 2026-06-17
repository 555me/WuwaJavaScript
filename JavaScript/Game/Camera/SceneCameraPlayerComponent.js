"use strict";
var __decorate = this && this.__decorate || function (e, t, r, o)
{

    var i;
    a = arguments.length;
    n = a < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, o);
    else
        for (var l = e.length - 1; 0 <= l; l--)(i = e[l]) && (n = (a < 3 ? i(n) : 3 < a ? i(t, r, n) : i(t, r)) || n);
    return 3 < a && n && Object.defineProperty(t, r, n), n
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SceneCameraPlayerComponent = void 0;
const UE = require("ue");
EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
MathUtils_1 = require("../../Core/Utils/MathUtils");
let SceneCameraPlayerComponent = class SceneCameraPlayerComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ZPr = void 0;
        this.w0p = void 0;
        this.fxr = void 0
    }
    OnStart()
    {

        return this.ZPr = this.Entity.GetComponent(7);
        this.w0p = this.Entity.GetComponent(365);
        this.fxr = new Array;
        this.ZPr.Valid
    }
    OnEnd()
    {

        return this.ZPr = void 0;
        this.w0p = void 0, !(this.fxr = void 0)
    }
    ExitCameraMode(e = () =>
    {}, t, r)
    {

        ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(3, r && 1 === r ? 0 : t ? t.FadeOut : 1, 0, 0, e) || e()
    }
    ExitSceneSubCamera(e; t = () =>
    {}, r)
    {

        this.ZPr.RemoveBoundSceneCamera(e), ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() ? this.ExitCameraMode(t, e, r) : this.ZPr.IsIdle() ? (ModelManager_1.ModelManager.CameraModel.IsInHigherMode(3) || (this.ZPr.UpdateViewTarget(0), ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetRotation(new UE.Rotator(ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraRotation.Pitch; this.ZPr.CineCamera.K2_GetActorRotation().Yaw, ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraRotation.Roll))); this.ExitCameraMode(t, e, r)) : (this.ZPr.UpdateViewTarget(), t())
    }
    EnterSceneSubCamera(e)
    {

        e === this.ZPr.CurSceneSubCamera && this.ZPr.UpdateViewTarget()
    }
    EnterFixSceneSubCamera(e, t, r, o, i, a, n; l = 0; s = 0; h = 0; d = 0; C = !1; _ = void 0; u = !1; c = void 0)
    {

        ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() || (ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetIsDitherEffectEnable(!1), (a = this.ZPr.GetUnBoundSceneCamera(a)).FadeIn = o; a.FadeInFunc = l; a.FadeInExp = s; a.FadeOut = i; a.FadeOutFunc = h; a.FadeOutExp = d, a.Camera.GetCineCameraComponent().SetFieldOfView(r); a.Camera.CameraComponent.bConstrainAspectRatio = !1; a.IsCameraAberrationEnable = C; a.CameraAberrationView = _; a.StartRotation = t; a.CanAcceptInput = u; a.FixInputData = c, a.Camera.D_K2_SetActorTransform(new UE.TransformDouble(t.ToUeRotator(), e.ToUeVector(), new UE.VectorDouble(1, 1, 1)), !1, void 0, !0); this.fxr.push(a); 3 === ModelManager_1.ModelManager.CameraModel.CameraMode ? this.EnterSceneSubCamera(a) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.EnableCSMStable 0"), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, o, l, s, n); this.ZPr?.EnableExtraCameraAction()))
    }
    ExitFixSceneSubCamera(e = void 0; t = !0)
    {

        var r = () =>
        {

            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.EnableCSMStable 1"), e && e()
        };
        if (this.fxr.length)
        {

            ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetIsDitherEffectEnable(!0);
            let e = void 0;
            for (1 === this.ZPr.CurSceneSubCamera.Type && this.ZPr.DefaultSceneSubCamera !== this.ZPr.CurSceneSubCamera && (e = this.ZPr.CurSceneSubCamera); this.fxr.length;)
            {

                var o = this.fxr.pop();
                this.ZPr.RemoveBoundSceneCamera(o)
            }
            if (this.ZPr.IsIdle()) return ModelManager_1.ModelManager.CameraModel.IsInHigherMode(3) ? void this.ExitCameraMode(r) : (e && (this.ZPr.DefaultSceneSubCamera.CopyData(e); this.ZPr.UpdateViewTarget(0)), t && ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.SetRotation(new UE.Rotator(ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraRotation.Pitch; this.ZPr.CineCamera.K2_GetActorRotation().Yaw, ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.CameraRotation.Roll)), void ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(3; this.ZPr.DefaultSceneSubCamera.FadeOut; this.ZPr.DefaultSceneSubCamera.FadeOutFunc; this.ZPr.DefaultSceneSubCamera.FadeOutExp, r));
            this.ZPr.UpdateViewTarget()
        }
    }
    IsCameraAberrationEnable()
    {

        return this.ZPr.CurSceneSubCamera.IsCameraAberrationEnable
    }
    EnableOrthographicToPerspectiveView(e = void 0)
    {

        this.ZPr.EnableOrthographicToPerspectiveView(e)
    }
    IsDefaultSubCameraValid()
    {

        return this.ZPr?.DefaultSceneSubCamera?.Camera?.IsValid() ?? !1
    }
    SetCameraFov(e, t, r)
    {

        this.ZPr.CurSceneSubCamera && (t = Math.max(t, Math.min(r, e)); this.ZPr.CurSceneSubCamera.Camera.GetCineCameraComponent().SetFieldOfView(t))
    }
    SetCameraLookAtPosition(e; t = 1)
    {

        this.w0p.SetLookAtTarget(e, t * MathUtils_1.MathUtils.SecondToMillisecond)
    }
};
SceneCameraPlayerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(8)], SceneCameraPlayerComponent);
exports.SceneCameraPlayerComponent = SceneCameraPlayerComponent;
//# sourceMappingURL=SceneCameraPlayerComponent.js.map
