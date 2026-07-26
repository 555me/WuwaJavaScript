"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSeparateCamera = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
CameraModel_1 = require("../../Camera/CameraModel");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSeparateCamera extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.Params = void 0;
        this.CameraModel = void 0;
        this.Tj0 = [];
        this.LP0 = Vector2D_1.Vector2D.Create();
        this.wP0 = Vector2D_1.Vector2D.Create()
    }
    ExecuteNew(e, t)
    {
        e ? (this.Params = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]行为开始"); this.m8()) : this.FinishExecute(!1)
    }
    async m8()
    {
        await this.Rj0();
        this.Lj0();
        this.FinishExecute(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]行为结束")
    }
    async Rj0()
    {
        var e = [];
        switch (this.Params.Config.Type)
        {
            case "Adjust":
                for (const t of this.Params.Config.AdjustConfigs) e.push(this.SAo(t.Transition.TransitionCurve));
                break;
            case "Exit":
                for (const r of this.Params.Config.ExitConfigs) e.push(this.SAo(r.Transition.TransitionCurve))
        }
        this.Tj0 = await Promise.all(e)
    }
    Lj0()
    {
        switch (this.Params.Config.Type)
        {
            case "Init":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]初始化分屏");
                for (const h of this.Params.Config.InitConfigs)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]初始化分屏", ["cameraName", h.SubScreenKey]), "Preset" === h.Type ? (this.bP0(h.AnchorType; this.LP0); this.PP0(h.AnchorType; this.wP0)) : (this.LP0.X = h.InitConfig.Anchor.X ?? 0; this.LP0.Y = h.InitConfig.Anchor.Y ?? 0; this.wP0.X = h.InitConfig.Size.X ?? 0; this.wP0.Y = h.InitConfig.Size.Y ?? 0);
                    var e = h.SubScreenKey;
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(e; this.LP0; this.wP0, !1, !0)
                }
                break;
            case "Adjust":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]调整分屏");
                for (const _ of this.Params.Config.AdjustConfigs)
                {
                    var t = "Main" === _.TargetScreen.Type ? CameraModel_1.MAIN_CAMERA : _.TargetScreen.SubScreenKey;
                    r = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]调整分屏", ["cameraName", t]); this.LP0.X = _.TargetSubScreenConfig.Anchor.X ?? 0; this.LP0.Y = _.TargetSubScreenConfig.Anchor.Y ?? 0; this.wP0.X = _.TargetSubScreenConfig.Size.X ?? 0; this.wP0.Y = _.TargetSubScreenConfig.Size.Y ?? 0, _.Transition.TransitionDuration);
                    s = _.TargetSubScreenConfig.IsSeamlessScreen ?? !1;
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(t), ControllerHolder_1.ControllerHolder.CameraController.FadeSeparateCamera(t, r; this.LP0; this.wP0, s; this.wj0(_.Transition.TransitionCurve), () =>
                    {}, !0)
                }
                break;
            case "Exit":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]离开分屏");
                for (const n of this.Params.Config.ExitConfigs)
                {
                    var o = "Main" === n.TargetScreen.Type ? CameraModel_1.MAIN_CAMERA : n.TargetScreen.SubScreenKey;
                    i = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 58, "[分屏相机][关卡事件]离开分屏", ["cameraName", o]); this.LP0.X = n.TargetSubScreenConfig.Anchor.X ?? 0; this.LP0.Y = n.TargetSubScreenConfig.Anchor.Y ?? 0; this.wP0.X = n.TargetSubScreenConfig.Size.X ?? 0; this.wP0.Y = n.TargetSubScreenConfig.Size.Y ?? 0, n.Transition.TransitionDuration);
                    a = n.TargetSubScreenConfig.IsSeamlessScreen ?? !1;
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(o), ControllerHolder_1.ControllerHolder.CameraController.DestroySeparateCameraModel(o, i; this.LP0; this.wP0, a; this.wj0(n.Transition.TransitionCurve), () =>
                    {})
                }
        }
    }
    async SAo(t)
    {
        if (!StringUtils_1.StringUtils.IsNothing(t))
        {
            const r = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat; e =>
            {
                e ? r.SetResult(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "[分屏镜头]曲线资源加载失败", ["Path", t]); r.SetResult(void 0))
            }), r.Promise
        }
    }
    wj0(t)
    {
        if (!(this.Tj0.length <= 0)) return this.Tj0.find(e => e && t.endsWith(e.GetName()))
    }
    bP0(e, t)
    {
        switch (e)
        {
            case "Left":
                t.Set(0, 0);
                break;
            case "Right":
                t.Set(1, 0);
                break;
            case "Top":
                t.Set(0, 0);
                break;
            case "Bottom":
                t.Set(0, 1);
                break;
            default:
                t.Set(0, 0)
        }
        return t
    }
    PP0(e, t)
    {
        switch (e)
        {
            case "Left":
            case "Right":
                t.Set(0, 1);
                break;
            case "Top":
            case "Bottom":
                t.Set(1, 0);
                break;
            default:
                t.Set(0, 0)
        }
        return t
    }
    OnReset()
    {
        this.Tj0.length = 0
    }
}
exports.LevelEventSeparateCamera = LevelEventSeparateCamera;
//# sourceMappingURL=LevelEventSeparateCamera.js.map
