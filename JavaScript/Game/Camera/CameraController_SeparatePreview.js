"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceSeparateCameraPreviewController = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
CameraParams_1 = require("./CameraParams");
kuroSplitScreenPreviewController = UE.KuroSplitScreenPreviewController;
EDITOR_PREVIEW_MAIN_CAMERA = "__EditorPreviewMainCamera";
class EditorPreviewCameraOwnership
{
    constructor(e, r)
    {
        this.OwnerId = void 0;
        this.CameraModel = void 0;
        this.OwnerId = e;
        this.CameraModel = r
    }
}
class EditorPreviewOwnedCamera
{
    constructor(e, r)
    {
        this.CameraName = void 0;
        this.CameraModel = void 0;
        this.CameraName = e;
        this.CameraModel = r
    }
}
class EditorPreviewMainCameraLayoutSnapshot
{
    constructor(e, r, t)
    {
        this.ViewLocation = e;
        this.ViewSize = r;
        this.EnableScissorOffset = t
    }
}
class SequenceSeparateCameraPreviewController
{
    static BeginEditorPreview(e)
    {
        return !(!e || !ModelManager_1.ModelManager.CameraModel || this.l4M() || (this._4M && this._4M !== e ? (this.u4M.has(e) || (this.u4M.add(e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "[LevelSequence分屏预览]已有其他Sequencer占用预览", ["activeOwner";
this._4M], ["rejectedOwner", e])), 1) : (this.c4M(e), 0)))
    }
    static PrepareEditorPreviewMainCamera(r, t)
    {
        if (this.BeginEditorPreview(r))
        {
            let e = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(EDITOR_PREVIEW_MAIN_CAMERA);
            var a = this.d4M.get(EDITOR_PREVIEW_MAIN_CAMERA);
            if (!e || a?.OwnerId === r && a.CameraModel === e)
            {
                if (!e)
                {
                    if (!(e = ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(EDITOR_PREVIEW_MAIN_CAMERA, Vector2D_1.Vector2D.Create(), Vector2D_1.Vector2D.Create(), !1, !1))) return void this.m4M("创建预览主屏失败");
                    this.d4M.set(EDITOR_PREVIEW_MAIN_CAMERA,
                    {
                        OwnerId: r,
                        CameraModel: e
                    })
                }
                var o = this.o4M(e, EDITOR_PREVIEW_MAIN_CAMERA, !1);
                if (o && this.n4M(e, EDITOR_PREVIEW_MAIN_CAMERA, o))
                {
                    if (t.bEnabled ? this.a4M(EDITOR_PREVIEW_MAIN_CAMERA, t) : this.g4M(EDITOR_PREVIEW_MAIN_CAMERA); this.f4M()) return this.C4M = !0, o;
                    this.m4M("隐藏真实主屏失败")
                }
                else this.m4M("配置预览主屏失败")
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏预览]预览主屏已被其他流程占用", ["ownerId", r], ["currentOwner", a?.OwnerId ?? "RuntimeOrUnknown"]);
            this.m4M("预览主屏被其他流程占用")
        }
    }
    static PrepareEditorPreviewSeparateCamera(r, t, a)
    {
        t = t.toString();
        if (this.i4M(t) && a.bEnabled)
        {
            var o = this._4M !== r;
            if (this.BeginEditorPreview(r))
            {
                let e = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(t);
                var i = this.d4M.get(t);
                if (!e || i?.OwnerId === r && i.CameraModel === e)
                {
                    if (!e)
                    {
                        if (!(e = ControllerHolder_1.ControllerHolder.CameraController.InitSeparateCamera(t, Vector2D_1.Vector2D.Create(), Vector2D_1.Vector2D.Create(), !1, !1))) return void this.p4M(r, t, "创建预览副屏失败", o);
                        this.d4M.set(t,
                        {
                            OwnerId: r,
                            CameraModel: e
                        })
                    }
                    var s = this.o4M(e, t, !1);
                    if (s && this.n4M(e, t, s)) return this.a4M(t, a), s;
                    this.p4M(r, t, "配置预览副屏失败", o)
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏预览]副屏已被其他流程占用", ["ownerId", r], ["cameraName", t], ["currentOwner", i?.OwnerId ?? "RuntimeOrUnknown"]);
                this.p4M(r, t, "副屏已被其他流程占用", o)
            }
        }
    }
    static EndEditorPreview(e; r = !1)
    {
        e && this._4M === e && this.v4M("Sequencer预览结束", r)
    }
    static RequestRuntimeTakeover(e)
    {
        kuroSplitScreenPreviewController.RequestRuntimeTakeover(e);
        this.v4M(e)
    }
    static c4M(e)
    {
        this._4M !== e && (this.v4M("新的Sequencer预览接管"); this._4M = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Camera", 106, "[LevelSequence分屏预览]激活预览Owner", ["ownerId", e])
    }
    static m4M(e)
    {
        this.v4M(e)
    }
    static p4M(e, r, t, a)
    {
        a ? this.v4M(t) : this.y4M(e, r)
    }
    static v4M(e; r = !1)
    {
        var t = this._4M;
        if (t)
        {
            var a, o;
            i = [];
            for ([a, o] of this.d4M) o.OwnerId === t && (i.push(
            {
                CameraName: a,
                CameraModel: o.CameraModel
            }); this.d4M.delete(a));
            var s = this.C4M;
            n = this.S4M;
            _ = (this.C4M = !1; this.S4M = void 0; this.u4M.clear(); this._4M = void 0, ModelManager_1.ModelManager.CameraModel);
            if (_)
                if (s && this.M4M(n), r)
                {
                    const l = [];
                    for (const C of i)
                    {
                        let e = C.CameraModel;
                        (e = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(C.CameraName) === C.CameraModel ? ControllerHolder_1.ControllerHolder.CameraController.DetachSeparateCameraModel(C.CameraName) ?? C.CameraModel : e).SetViewInfo(Vector2D_1.Vector2D.Create(1, 0), Vector2D_1.Vector2D.Create(0, 1), !1), l.push(e)
                    }
                    0 < l.length && TimerSystem_1.TimerSystem.Next(() =>
                    {
                        for (const e of l) ControllerHolder_1.ControllerHolder.CameraController.DestroyDetachedSeparateCameraModel(e)
                    })
                }
            else
                for (const c of i) ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(c.CameraName) === c.CameraModel ? ControllerHolder_1.ControllerHolder.CameraController.DestroySeparateCameraModelImmediately(c.CameraName) : ControllerHolder_1.ControllerHolder.CameraController.DestroyDetachedSeparateCameraModel(c.CameraModel);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 106, "[LevelSequence分屏预览]释放预览Owner", ["ownerId", t], ["reason", e])
        }
    }
    static y4M(e, r)
    {
        var t = this.d4M.get(r);
        t?.OwnerId === e && (this.d4M.delete(r), ModelManager_1.ModelManager.CameraModel) && (ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(r) === t.CameraModel ? ControllerHolder_1.ControllerHolder.CameraController.DestroySeparateCameraModelImmediately(r) : ControllerHolder_1.ControllerHolder.CameraController.DestroyDetachedSeparateCameraModel(t.CameraModel))
    }
    static l4M()
    {
        return !!ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera?.GetLevelSequenceActor()
    }
    static o4M(e, r, t)
    {
        var e = e.SequenceCamera;
        a = e?.DisplayComponent?.CineCamera;
        e = e?.PlayerComponent;
        o = a?.IsValid() ?? !1;
        i = e?.Valid ?? !1;
        if (a && e && o && i) return e.SetSeparateSequencePlayerLogicEnabled(t), a;
        Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏预览]创建后Sequence相机组件无效，回滚分屏相机", ["cameraName", r], ["isCineCameraValid", o], ["isPlayerComponentValid", i])
    }
    static n4M(e, r, t)
    {
        return 1 === e.CameraMode && e.CurrentCameraActor === t || (ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(1, 0, 0, 0, () =>
        {}, !1, r); 1 === e.CameraMode && e.CurrentCameraActor === t) || (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏预览]切换SequenceMode失败，回滚分屏相机", ["cameraName", r], ["cameraMode", e.CameraMode], ["isExpectedViewTarget";
e.CurrentCameraActor === t]), !1)
    }
    static i4M(e)
    {
        return 0 < e.length && "None" !== e && e !== CameraParams_1.MAIN_CAMERA && e !== EDITOR_PREVIEW_MAIN_CAMERA
    }
    static a4M(e, r)
    {
        ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e)?.SetViewInfo(Vector2D_1.Vector2D.Create(r.Location.X, r.Location.Y), Vector2D_1.Vector2D.Create(r.Size.X, r.Size.Y), r.bEnableScissorOffset)
    }
    static g4M(e)
    {
        ModelManager_1.ModelManager.CameraModel && ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e)?.SetViewInfo(Vector2D_1.Vector2D.Create(0, 0), Vector2D_1.Vector2D.Create(1, 1), !1)
    }
    static f4M()
    {
        var e = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(CameraParams_1.MAIN_CAMERA);
        r = e?.SeparateCameraLayout;
        return e && r ? 0 !== r.CurrentBlendState ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "[LevelSequence分屏预览]真实主屏布局过渡期间拒绝启动预览"), !1) : (this.C4M || (this.S4M = new EditorPreviewMainCameraLayoutSnapshot(Vector2D_1.Vector2D.Create(r.CurrentViewLocation.X, r.CurrentViewLocation.Y), Vector2D_1.Vector2D.Create(r.CurrentViewSize.X, r.CurrentViewSize.Y), r.EnableScissorOffset)); e.SetViewInfo(Vector2D_1.Vector2D.Create(1, 0), Vector2D_1.Vector2D.Create(0, 1), !1), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "[LevelSequence分屏预览]隐藏真实主屏前无法读取布局"), !1)
    }
    static M4M(e)
    {
        e ? ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(CameraParams_1.MAIN_CAMERA)?.SetViewInfo(e.ViewLocation, e.ViewSize, e.EnableScissorOffset) : this.g4M(CameraParams_1.MAIN_CAMERA)
    }
}(exports.SequenceSeparateCameraPreviewController = SequenceSeparateCameraPreviewController)._4M = void 0;
SequenceSeparateCameraPreviewController.d4M = new Map;
SequenceSeparateCameraPreviewController.u4M = new Set;
SequenceSeparateCameraPreviewController.C4M = !1;
SequenceSeparateCameraPreviewController.S4M = void 0;
//# sourceMappingURL=CameraController_SeparatePreview.js.map
