"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EffectSystem = exports.EFFECT_LIFETIME_FLOAT_TO_INT = exports.EFFECT_REASON_LENGTH_LIMIT = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Lru_1 = require("../../Core/Container/Lru");
EffectEnvironment_1 = require("../../Core/Effect/EffectEnvironment");
GlobalData_1 = require("../GlobalData");
EEffectStoppingTimeSource_1 = require("./EEffectStoppingTimeSource");
KuroEffectSystem_1 = require("./KuroEffectSystem/KuroEffectSystem");
TsEffectSystem_1 = require("./TsEffectSystem");
EFFECT_BLACK_LIST = (exports.EFFECT_REASON_LENGTH_LIMIT = 4; exports.EFFECT_LIFETIME_FLOAT_TO_INT = 1e4, new Set(["/Game/Aki/Scene/EffectDataAsset/DA_Base/DA_ClusterStuff/Dust/DA_Fx_Sc3_Cluster_Dust_PMMD.DA_Fx_Sc3_Cluster_Dust_PMMD"]));
class EffectSystem
{
    static get Vdc()
    {
        return this.oCc || (this.oCc = new KuroEffectSystem_1.KuroEffectSystem);
        this.oCc
    }
    static get jdc()
    {
        return this.nCc || (this.nCc = new TsEffectSystem_1.TsEffectSystem);
        this.nCc
    }
    static Initialize()
    {
        if (this.Ndc = EffectEnvironment_1.EffectEnvironment.OpenCppOptimize, cpp_1.FEffectSystem.SetUseDebugDrawNew(this.Ndc); this.Ndc)
        {
            if (this.Vdc.Initialize()) return !0;
            this.Ndc = !1
        }
        return this.jdc.Initialize()
    }
    static Clear()
    {
        return (this.Ndc ? this.Vdc : this.jdc).Clear()
    }
    static InitializeWithPreview(t)
    {
        Info_1.Info.IsGameRunning() || this.Vdc.PreviewInitState || (this.Vdc.InitializeWithPreview(t) ? this.Ndc = EffectEnvironment_1.EffectEnvironment.OpenCppOptimize : this.Ndc = !1; this.jdc.InitializeWithPreview(t))
    }
    static Tick(t)
    {
        (this.Ndc ? this.Vdc : this.jdc).Tick(t)
    }
    static AfterTick(t)
    {
        this.Ndc || this.jdc.AfterTick(t)
    }
    static ClearPool()
    {
        (this.Ndc ? this.Vdc : this.jdc).ClearPool()
    }
    static InitHandleWhenEnable(t)
    {
        return !this.Ndc && this.jdc.InitHandleWhenEnable(t)
    }
    static SpawnChildEffect(t, i, e, s, h; a = !0, c, r, n)
    {
        if (!this.Ndc) return this.jdc.SpawnChildEffect(t, i, e, s, h, a, c, r, n)
    }
    static AddRemoveHandle(t, i)
    {
        this.Ndc || this.jdc.AddRemoveHandle(t, i)
    }
    static StopEffect(t, i, e, s)
    {
        return !this.Ndc && this.jdc.StopEffect(t, i, e, s)
    }
    static CreateEffectLru(t)
    {
        return this.Ndc ? new Lru_1.Lru(t) : this.jdc.CreateEffectLru(t)
    }
    static SpawnEffectWithActor(t, i, e, s; h = !0, a; c = !0; r = 3)
    {
        return this.Ndc ? this.Vdc.SpawnEffectWithActor(t, i, e, s, h, a, c, r) : this.jdc.SpawnEffectWithActor(t, void 0, i, e, s, h, a, void 0, void 0, c, void 0, r, void 0, !0)
    }
    static RemoveKuroEffectHandle(t)
    {
        this.Ndc && this.Vdc.RemoveKuroEffectHandle(t)
    }
    static GetEffectLruCount(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectLruCount(t)
    }
    static GetEffectLruCapacity()
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectLruCapacity()
    }
    static SetEffectLruCapacity(t)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectLruCapacity(t)
    }
    static GetEffectLruSize()
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectLruSize()
    }
    static SpawnUnloopedEffect(t, i, e, s, h; a = 3, c, r, n; f = !1; o = !1)
    {
        return e && EFFECT_BLACK_LIST.has(e) ? 0 : (this.Ndc ? this.Vdc : this.jdc).SpawnUnloopedEffect(t, i, e, s, h, a, c, r, n, f, o)
    }
    static SpawnEffect(t, i, e, s, h; a = 3, c, r, n; f = !1; o = !1)
    {
        return e && EFFECT_BLACK_LIST.has(e) ? 0 : (this.Ndc ? this.Vdc : this.jdc).SpawnEffect(t, i, e, s, h, a, c, r, n, f, o)
    }
    static DynamicRegisterSpawnCallback(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).DynamicRegisterSpawnCallback(t, i)
    }
    static ForceCheckPendingInit(t)
    {
        (this.Ndc ? this.Vdc : this.jdc).ForceCheckPendingInit(t)
    }
    static SetEffectHidden(t, i; e = void 0; s = !1)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectHidden(t, i, e, s)
    }
    static SetEntityUltraSkillState(t, i)
    {
        this.Ndc && this.Vdc.SetEntityUltraSkillState(t, i)
    }
    static StopEffectById(t, i, e, s)
    {
        return (this.Ndc ? this.Vdc : this.jdc).StopEffectById(t, i, e, s)
    }
    static IsValid(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).IsValid(t)
    }
    static AddFinishCallback(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).AddFinishCallback(t, i)
    }
    static RemoveFinishCallback(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).RemoveFinishCallback(t, i)
    }
    static GetEffectActor(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectActor(t)
    }
    static GetSureEffectActor(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetSureEffectActor(t)
    }
    static GetNiagaraComponent(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetNiagaraComponent(t)
    }
    static GetSureNiagaraComponent(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetSureNiagaraComponent(t)
    }
    static ReplayEffect(t, i; e = void 0)
    {
        (this.Ndc ? this.Vdc : this.jdc).ReplayEffect(t, i, e)
    }
    static IsPlaying(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).IsPlaying(t)
    }
    static SetHandleLifeCycle(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetHandleLifeCycle(t, i)
    }
    static SetTimeScale(t, i; e = !1)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetTimeScale(t, i, e)
    }
    static SetAdditionTimeScale(t, i, e)
    {
        this.Ndc && this.Vdc.SetAdditionTimeScale(t, i, e)
    }
    static SetAdditionTimeScaleEnable(t, i)
    {
        this.Ndc && this.Vdc.SetAdditionTimeScaleEnable(t, i)
    }
    static GetAdditionTimeScaleEnable(t)
    {
        return !!this.Ndc && this.Vdc.GetAdditionTimeScaleEnable(t)
    }
    static FreezeHandle(t, i; e = !1)
    {
        (this.Ndc ? this.Vdc : this.jdc).FreezeHandle(t, i, e)
    }
    static IsHandleFreeze(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).IsHandleFreeze(t)
    }
    static HandleSeekToTime(t, i, e; s = !1)
    {
        return (this.Ndc ? this.Vdc : this.jdc).HandleSeekToTime(t, i, e, s)
    }
    static HandleSeekToTimeWithProcess(t, i; e = !1; s = -1)
    {
        (this.Ndc ? this.Vdc : this.jdc).HandleSeekToTimeWithProcess(t, i, e, s)
    }
    static GetSeekToTargetTime(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetSeekToTargetTime(t)
    }
    static SetEffectNotRecord(t; i = !0)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectNotRecord(t, i)
    }
    static GetPath(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetPath(t)
    }
    static SetEffectDataByNiagaraParam(t, i, e)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectDataByNiagaraParam(t, i, e)
    }
    static SetEffectParameterNiagara(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectParameterNiagara(t, i)
    }
    static SetEffectDataFloatConstParam(t, i, e)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectDataFloatConstParam(t, i, e)
    }
    static SetEffectExtraState(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectExtraState(t, i)
    }
    static SetEffectIgnoreVisibilityOptimize(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectIgnoreVisibilityOptimize(t, i)
    }
    static SetEffectStoppingTime(t, i; e = EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused)
    {
        this.Ndc ? this.Vdc.SetEffectStoppingTime(t, i, e) : e !== EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "SetEffectStoppingTime source 仅在 C++ EffectSystem 下生效", ["source", e]) : this.jdc.SetEffectStoppingTime(t, i)
    }
    static SetEffectStoppingTimeFromEntity(t, i; e = EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused)
    {
        this.Ndc ? this.Vdc.SetEffectStoppingTimeFromEntity(t, i, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "SetEffectStoppingTimeFromEntity 仅在 C++ EffectSystem 下生效", ["entityId", t])
    }
    static GlobalStoppingPlayTime(t = EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused)
    {
        return this.Ndc ? this.Vdc.GlobalStoppingPlayTime(t) : t !== EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "GlobalStoppingPlayTime source 仅在 C++ EffectSystem 下生效", ["source", t]), 0) : this.jdc.GlobalStoppingPlayTime
    }
    static GlobalStoppingTime(t = EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused)
    {
        return this.Ndc ? this.Vdc.GlobalStoppingTime(t) : t !== EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "GlobalStoppingTime source 仅在 C++ EffectSystem 下生效", ["source", t]), !1) : this.jdc.GlobalStoppingTime
    }
    static SetGlobalStoppingTime(t, i; e = EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused)
    {
        this.Ndc ? this.Vdc.SetGlobalStoppingTime(t, i, e) : e !== EEffectStoppingTimeSource_1.EEffectStoppingTimeSource.ScenePaused ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "SetGlobalStoppingTime source 仅在 C++ EffectSystem 下生效", ["source", e]) : this.jdc.SetGlobalStoppingTime(t, i)
    }
    static AttachToEffectSkeletalMesh(t, i, e, s)
    {
        (this.Ndc ? this.Vdc : this.jdc).AttachToEffectSkeletalMesh(t, i, e, s)
    }
    static AttachSkeletalMesh(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).AttachSkeletalMesh(t, i)
    }
    static CollectMaterialFloatCurve(t, i, e)
    {
        (this.Ndc ? this.Vdc : this.jdc).CollectMaterialFloatCurve(t, i, e)
    }
    static CollectMaterialVectorCurve(t, i, e)
    {
        (this.Ndc ? this.Vdc : this.jdc).CollectMaterialVectorCurve(t, i, e)
    }
    static CollectMaterialLinearColorCurve(t, i, e)
    {
        (this.Ndc ? this.Vdc : this.jdc).CollectMaterialLinearColorCurve(t, i, e)
    }
    static GetEffectModel(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectModel(t)
    }
    static GetTotalPassTime(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetTotalPassTime(t)
    }
    static GetPassTime(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetPassTime(t)
    }
    static GetHideOnBurstSkill(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetHideOnBurstSkill(t)
    }
    static GetEffectHandlesFromSkeletalMesh(t)
    {
        if (this.Ndc) return this.Vdc.GetEffectHandlesFromSkeletalMesh(t)
    }
    static RegisterCustomCheckOwnerFunc(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).RegisterCustomCheckOwnerFunc(t, i)
    }
    static EnableNiagaraDownSampling()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 37, "Enable Niagara Down Sampling"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Niagara.SystemSimulation.TickOptimizeEnable 1")
    }
    static DisableNiagaraDownSampling()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 37, "Disable Niagara Down Sampling"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Niagara.SystemSimulation.TickOptimizeEnable 0")
    }
    static SetEffectQualityLevel(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).SetEffectQualityLevel(t, i)
    }
    static TickHandleInEditor(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).TickHandleInEditor(t, i)
    }
    static GetLastPlayTime(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetLastPlayTime(t)
    }
    static GetLastStopTime(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetLastStopTime(t)
    }
    static UpdateBodyEffect(t, i, e, s)
    {
        (this.Ndc ? this.Vdc : this.jdc).UpdateBodyEffect(t, i, e, s)
    }
    static RegisterSyncTimeScaleHandle(t, i)
    {
        return !this.Ndc && this.jdc.RegisterSyncTimeScaleHandle(t, i)
    }
    static UnregisterSyncTimeScaleHandle(t, i)
    {
        return !this.Ndc && this.jdc.UnregisterSyncTimeScaleHandle(t, i)
    }
    static ClearOwnerEffectHandle(t, i)
    {
        this.Ndc || this.jdc.ClearOwnerEffectHandle(t, i)
    }
    static DebugUpdate(t, i)
    {
        (this.Ndc ? this.Vdc : this.jdc).DebugUpdate(t, i)
    }
    static GetEffectCount()
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetEffectCount()
    }
    static GetActiveEffectCount()
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetActiveEffectCount()
    }
    static DebugPrintAllErrorEffects()
    {
        (this.Ndc ? this.Vdc : this.jdc).DebugPrintAllErrorEffects()
    }
    static DebugPrintCurrentImportanceEffects()
    {
        (this.Ndc ? this.Vdc : this.jdc).DebugPrintCurrentImportanceEffects()
    }
    static DebugPrintEffect()
    {
        (this.Ndc ? this.Vdc : this.jdc).DebugPrintEffect()
    }
    static GetPlayerEffectLruSize(t)
    {
        return (this.Ndc ? this.Vdc : this.jdc).GetPlayerEffectLruSize(t)
    }
    static SetEffectStartRecording(t, i, e, s)
    {
        this.Ndc && this.Vdc.SetEffectStartRecording(t, i, e, s);
        this.jdc.SetEffectStartRecording(t, i, e, s)
    }
    static RefreshEffectSpecData(t)
    {
        this.Ndc && this.Vdc.RefreshEffectSpecData(t);
        this.jdc.RefreshEffectSpecData(t)
    }
}(exports.EffectSystem = EffectSystem).oCc = void 0;
EffectSystem.nCc = void 0;
EffectSystem.Ndc = !1;
//# sourceMappingURL=EffectSystem.js.map
