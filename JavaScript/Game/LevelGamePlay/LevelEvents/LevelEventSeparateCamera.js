"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSeparateCamera = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    CameraModel_1 = require("../../Camera/CameraModel"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSeparateCamera extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.Params = void 0, this.CameraModel = void 0, this.GH0 = [], this.Xb0 =
            Vector2D_1.Vector2D.Create(), this.Yb0 = Vector2D_1.Vector2D.Create()
    }
    ExecuteNew(e, t) {
        e ? (this.Params = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]行为开始"), this
        .m8()) : this.FinishExecute(!1)
    }
    async m8() {
        await this.qH0(), this.OH0(), this.FinishExecute(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event",
            57, "[分屏相机][关卡事件]行为结束")
    }
    async qH0() {
        var e = [];
        switch (this.Params.Config.Type) {
            case "Adjust":
                for (const t of this.Params.Config.AdjustConfigs) e.push(this.SAo(t.Transition
                .TransitionCurve));
                break;
            case "Exit":
                for (const r of this.Params.Config.ExitConfigs) e.push(this.SAo(r.Transition.TransitionCurve))
        }
        this.GH0 = await Promise.all(e)
    }
    OH0() {
        switch (this.Params.Config.Type) {
            case "Init":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]初始化分屏");
                for (const i of this.Params.Config.InitConfigs) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]初始化分屏", ["cameraName", i
                        .SubScreenKey
                    ]), "Preset" === i.Type ? (this.zb0(i.AnchorType, this.Xb0), this.Jb0(i.AnchorType, this
                        .Yb0)) : (this.Xb0.X = i.InitConfig.Anchor.X ?? 0, this.Xb0.Y = i.InitConfig.Anchor
                        .Y ?? 0, this.Yb0.X = i.InitConfig.Size.X ?? 0, this.Yb0.Y = i.InitConfig.Size.Y ??
                        0);
                    var e = i.SubScreenKey;
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(
                        e, this.Xb0, this.Yb0, !0)
                }
                break;
            case "Adjust":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]调整分屏");
                for (const a of this.Params.Config.AdjustConfigs) {
                    var t = "Main" === a.TargetScreen.Type ? CameraModel_1.MAIN_CAMERA : a.TargetScreen
                        .SubScreenKey,
                        r = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]调整分屏", [
                                "cameraName", t
                            ]), this.Xb0.X = a.TargetSubScreenConfig.Anchor.X ?? 0, this.Xb0.Y = a
                            .TargetSubScreenConfig.Anchor.Y ?? 0, this.Yb0.X = a.TargetSubScreenConfig.Size.X ??
                            0, this.Yb0.Y = a.TargetSubScreenConfig.Size.Y ?? 0, a.Transition.TransitionDuration
                            );
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController
                        .GetSeparateCameraModel(t), ControllerHolder_1.ControllerHolder.CameraController
                        .FadeSeparateCamera(t, r, this.Xb0, this.Yb0, this.FH0(a.Transition.TransitionCurve),
                        () => {}, !0)
                }
                break;
            case "Exit":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]离开分屏");
                for (const h of this.Params.Config.ExitConfigs) {
                    var s = "Main" === h.TargetScreen.Type ? CameraModel_1.MAIN_CAMERA : h.TargetScreen
                        .SubScreenKey,
                        o = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[分屏相机][关卡事件]离开分屏", [
                                "cameraName", s
                            ]), this.Xb0.X = h.TargetSubScreenConfig.Anchor.X ?? 0, this.Xb0.Y = h
                            .TargetSubScreenConfig.Anchor.Y ?? 0, this.Yb0.X = h.TargetSubScreenConfig.Size.X ??
                            0, this.Yb0.Y = h.TargetSubScreenConfig.Size.Y ?? 0, h.Transition.TransitionDuration
                            );
                    this.CameraModel = ControllerHolder_1.ControllerHolder.CameraController
                        .GetSeparateCameraModel(s), ControllerHolder_1.ControllerHolder.CameraController
                        .DestroySeparateCameraModel(s, o, this.Xb0, this.Yb0, this.FH0(h.Transition
                            .TransitionCurve), () => {})
                }
        }
    }
    async SAo(t) {
        if (!StringUtils_1.StringUtils.IsNothing(t)) {
            const r = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, e => {
                e ? r.SetResult(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                    "[分屏镜头]曲线资源加载失败", ["Path", t]), r.SetResult(void 0))
            }), r.Promise
        }
    }
    FH0(t) {
        if (!(this.GH0.length <= 0)) return this.GH0.find(e => e && t.endsWith(e.GetName()))
    }
    zb0(e, t) {
        switch (e) {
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
    Jb0(e, t) {
        switch (e) {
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
    OnReset() {
        this.GH0.length = 0
    }
}
exports.LevelEventSeparateCamera = LevelEventSeparateCamera;
//# sourceMappingURL=LevelEventSeparateCamera.js.map
