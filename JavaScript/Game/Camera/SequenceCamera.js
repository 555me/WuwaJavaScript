"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceCamera = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
Entity_1 = require("../../Core/Entity/Entity");
GameBudgetAllocatorConfigCreator_1 = require("../World/Define/GameBudgetAllocatorConfigCreator");
SequenceCameraDisplayComponent_1 = require("./SequenceCameraDisplayComponent");
SequenceCameraPlayerComponent_1 = require("./SequenceCameraPlayerComponent");
kuroSplitScreenPreviewController = UE.KuroSplitScreenPreviewController;
class SequenceSeparateCameraBinding
{
    constructor(e, t, r)
    {
        this.SequenceCameraTag = e;
        this.CineCamera = t;
        this.CameraModel = r
    }
}
class SequenceCamera extends Entity_1.Entity
{
    constructor()
    {
        super(...arguments);
        this.ele = void 0;
        this.yme = void 0;
        this.E4M = void 0;
        this.I4M = void 0;
        this.T4M = new Map;
        this.R4M = !1
    }
    static StaticGameBudgetConfig()
    {
        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTick2Config
    }
    get DisplayComponent()
    {
        return this.ele
    }
    get PlayerComponent()
    {
        return this.yme
    }
    SetPlayCameraSequenceEnabled(e)
    {
        this.yme?.SetPlayCameraSequenceEnabled(e)
    }
    SetSeparateSequencePlayerLogicEnabled(e)
    {
        this.yme?.SetSeparateSequencePlayerLogicEnabled(e)
    }
    RegisterLevelSequenceActor(e)
    {
        e?.IsValid() ? this.I4M !== e && (kuroSplitScreenPreviewController.RequestRuntimeTakeover("主屏LevelSequenceActor注册接管"); this.I4M && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 106, "主屏SequenceCamera注册被新的LevelSequenceActor覆盖", ["oldActor";
this.w4M(this.I4M)], ["newActor";
this.w4M(e)]); this.L4M(this.I4M)); this.I4M = e) : Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 106, "拒绝注册无效的主屏LevelSequenceActor")
    }
    UnregisterLevelSequenceActor(e)
    {
        this.I4M === e && (this.L4M(e); this.I4M = void 0)
    }
    GetLevelSequenceActor()
    {
        return this.I4M?.IsValid() ? this.I4M : void 0
    }
    HasSeparateCameraTagBinding(e)
    {
        for (const t of this.T4M.values())
            if (t.SequenceCameraTag.op_Equality(e)) return !0;
        return !1
    }
    RegisterSeparateCameraBinding(e, t, r, i)
    {
        this.T4M.set(e, new SequenceSeparateCameraBinding(t, r, i))
    }
    RemoveSeparateCameraBinding(e)
    {
        var t = this.T4M.get(e);
        r = this.I4M;
        this.T4M.delete(e), t && r?.IsValid() && t.CineCamera.IsValid() && r.RemoveBindingByTag(t.SequenceCameraTag, t.CineCamera, !0)
    }
    MarkMainCameraLayoutOverridden()
    {
        this.R4M = !0
    }
    ClearMainCameraLayoutOverride()
    {
        this.R4M = !1
    }
    w4M(e)
    {
        return e.IsValid() ? e.GetName() : "InvalidActor"
    }
    L4M(e)
    {
        var t, r;
        i = new Map(this.T4M);
        a = this.R4M;
        this.T4M.clear();
        this.R4M = !1;
        for ([t, r] of i) e?.IsValid() && r.CineCamera.IsValid() && e.RemoveBindingByTag(r.SequenceCameraTag, r.CineCamera, !0), r.CameraModel.ReleaseOwnedSequenceSeparateCamera(t);
        a && this.E4M?.ResetMainCameraLayout()
    }
    OnCreate(e)
    {
        return e ? (this.E4M = e, !!this.AddComponent(SequenceCameraDisplayComponent_1.SequenceCameraDisplayComponent, 0, e) && !!this.AddComponent(SequenceCameraPlayerComponent_1.SequenceCameraPlayerComponent, 0, e) && (this.RegisterToGameBudgetController(void 0), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 58, "Invalid CameraModelInstance on Create SequenceCamera"), !1)
    }
    OnStart()
    {
        return this.ele = this.GetComponent(9);
        this.yme = this.GetComponent(10), !0
    }
    OnClear()
    {
        return this.L4M(this.I4M);
        this.I4M = void 0;
        this.E4M = void 0;
        this.ele = void 0, !(this.yme = void 0)
    }
}
exports.SequenceCamera = SequenceCamera;
//# sourceMappingURL=SequenceCamera.js.map
