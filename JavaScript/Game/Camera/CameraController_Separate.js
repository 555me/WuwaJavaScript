"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceSeparateCameraController = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
Macro_1 = require("../../Core/Preprocessor/Macro");
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
CameraParams_1 = require("./CameraParams");
class SequenceSeparateCameraController
{
    static CreateSequenceSeparateCamera(e, a, r, o)
    {
        var t, n, l;
        e = e.toString();
        c = a.toString();
        return this.ewM(e) ? this.twM(c) ? !!ModelManager_1.ModelManager.CameraModel && !!(n = (t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera)?.GetLevelSequenceActor())?.IsValid() && (t.HasSeparateCameraTagBinding(a) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]SequenceCameraTag 已被其他副屏占用", ["cameraName", e], ["sequenceCameraTag", c]), !1) : ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]CameraName 已存在，拒绝接管", ["cameraName", e]), !1) : (l = ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(e, Vector2D_1.Vector2D.Create(), Vector2D_1.Vector2D.Create(), !1, !1)) ? (o = this.iwM(l, e, o)) ? this.rwM(l, e, o) && this.owM(n, e, a, o) ? (t.RegisterSeparateCameraBinding(e, a, o, l); this.nwM(e, r), !0) : this.swM(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]配置SequenceCamera组件失败", ["cameraName", e]); this.swM(e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]初始化副屏相机失败", ["cameraName", e]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]SequenceCameraTag 非法", ["sequenceCameraTag", c]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]CameraName 非法", ["cameraName", e]), !1)
    }
    static UpdateSequenceSeparateCamera(e, a)
    {
        ModelManager_1.ModelManager.CameraModel && (e = e.toString(); this.nwM(e, a))
    }
    static DestroySequenceSeparateCamera(e)
    {
        e = e.toString();
        this.ewM(e) && ModelManager_1.ModelManager.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e) && (ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.RemoveSeparateCameraBinding(e), ControllerHolder_1.ControllerHolder.CameraController.DestroySeparateCameraModelImmediately(e))
    }
    static UpdateSequenceMainCamera(e)
    {
        e.bEnabled && ModelManager_1.ModelManager.CameraModel && (this.nwM(CameraParams_1.MAIN_CAMERA, e), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.MarkMainCameraLayoutOverridden())
    }
    static ResetSequenceMainCamera()
    {
        ModelManager_1.ModelManager.CameraModel && (ControllerHolder_1.ControllerHolder.CameraController.MainModel.ResetMainCameraLayout(), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.ClearMainCameraLayoutOverride())
    }
    static iwM(e, a, r)
    {
        var e = e.SequenceCamera;
        o = e?.DisplayComponent?.CineCamera;
        e = e?.PlayerComponent;
        t = o?.IsValid() ?? !1;
        n = e?.Valid ?? !1;
        if (o && e && t && n) return e.SetSeparateSequencePlayerLogicEnabled(r), o;
        Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]创建后Sequence相机组件无效，回滚分屏相机", ["cameraName", a], ["isCineCameraValid", t], ["isPlayerComponentValid", n])
    }
    static rwM(e, a, r)
    {
        return ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(1, 0, 0, 0, () =>
        {}, !1, a);
        1 === e.CameraMode && e.CurrentCameraActor === r || (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]切换SequenceMode失败，回滚分屏相机", ["cameraName", a], ["cameraMode", e.CameraMode], ["isExpectedViewTarget";
e.CurrentCameraActor === r]), !1)
    }
    static owM(e, a, r, o)
    {
        var t = UE.NewArray(UE.Actor);
        t = (t.Add(o); e.SetBindingByTag(r, t, !1, !0); e.GetBindingByTag(r, !0));
        n = t.Num();
        return 1 === n && t.Get(0) === o || (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏]绑定结果与目标CineCamera不一致，回滚分屏相机", ["cameraName", a], ["sequenceCameraTag", r.toString()], ["bindingCount", n]), e.RemoveBindingByTag(r, o, !0), !1)
    }
    static ewM(e)
    {
        return 0 < e.length && "None" !== e && e !== CameraParams_1.MAIN_CAMERA
    }
    static twM(e)
    {
        return 0 < e.length && "None" !== e
    }
    static swM(e)
    {
        return ControllerHolder_1.ControllerHolder.CameraController.DestroySeparateCameraModelImmediately(e), !1
    }
    static nwM(e, a)
    {
        ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e)?.SetViewInfo(Vector2D_1.Vector2D.Create(a.Location.X, a.Location.Y), Vector2D_1.Vector2D.Create(a.Size.X, a.Size.Y), a.bEnableScissorOffset)
    }
}
exports.SequenceSeparateCameraController = SequenceSeparateCameraController;
//# sourceMappingURL=CameraController_Separate.js.map
