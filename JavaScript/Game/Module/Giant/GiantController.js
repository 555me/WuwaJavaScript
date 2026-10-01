"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ICommon_1 = require("../../../UniverseEditor/Interface/ICommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ConditionGroupData_1 = require("../Activity/ConditionGroupData");
FlowController_1 = require("../Plot/Flow/FlowController");
GiantBodyActor_1 = require("./GiantBodyActor");
GiantConfig_1 = require("./GiantConfig");
GiantDefine_1 = require("./GiantDefine");
class GiantController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.Gpi();
        this.sCe(), !0
    }
    static OnClear()
    {
        return this.Npi();
        this.aCe(), GiantConfig_1.GiantConfig.ClearSettingData(), !0
    }
    static Gpi()
    {
        Net_1.Net.Register(27770, GiantController.DDy), Net_1.Net.Register(22958, GiantController.ADy), Net_1.Net.Register(29470, GiantController.UDy), Net_1.Net.Register(27800, GiantController.xDy), Net_1.Net.Register(18458, GiantController.QXy), Net_1.Net.Register(18717, GiantController.XXy), Net_1.Net.Register(22982, GiantController.YXy), Net_1.Net.Register(29495, GiantController.zXy), Net_1.Net.Register(26790, GiantController.TrS)
    }
    static Npi()
    {
        Net_1.Net.UnRegister(27770), Net_1.Net.UnRegister(22958), Net_1.Net.UnRegister(29470), Net_1.Net.UnRegister(27800), Net_1.Net.UnRegister(18458), Net_1.Net.UnRegister(18717), Net_1.Net.UnRegister(22982), Net_1.Net.UnRegister(29495), Net_1.Net.UnRegister(26790)
    }
    static sCe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, GiantController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, GiantController.Cu1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetNewItem, GiantController.ofS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemoveItemRedDot, GiantController.ofS)
    }
    static aCe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, GiantController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, GiantController.Cu1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetNewItem, GiantController.ofS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemoveItemRedDot, GiantController.ofS)
    }
    static SetGiantSystemUnlocked(t)
    {
        var o = ModelManager_1.ModelManager.GiantModel;
        void 0 !== o && o.GetIsUnlocked() !== t && (o.SetIsUnlocked(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantUnlockChange, t))
    }
    static SwitchAnimation(t, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.SwitchAnimation] SwitchAnimation Call");
        var e;
        n = ModelManager_1.ModelManager.GiantModel;
        void 0 !== n && (e = n.GetCurrentIdleKey()) !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.SwitchAnimation] SwitchAnimation", ["target", t]); n.SetCurrentIdleKey(t), GiantBodyActor_1.GiantBodyActor.SetCurrentIdleAnimKey(t), GiantController.BDy(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantIdleChange, e, t, o))
    }
    static BDy(t, o)
    {
        t = t === ICommon_1.EGiantIdleType.Rest;
        o = o === ICommon_1.EGiantIdleType.Rest;
        t != o && (o ? GiantController.kDy() : GiantController.GDy())
    }
    static kDy()
    {
        GiantController.GDy();
        var t = GiantConfig_1.GiantConfig.GetRestLoopAnimSwitchTimeSeconds();
        void 0 !== t && (GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(!0); GiantController.qDy = TimerSystem_1.TimerSystem.Forever(() =>
        {
            GiantController.ODy = !GiantController.ODy, GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(GiantController.ODy)
        }, 1e3 * t))
    }
    static GDy()
    {
        void 0 !== GiantController.qDy && (TimerSystem_1.TimerSystem.Remove(GiantController.qDy); GiantController.qDy = void 0; GiantController.ODy = !0, GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(!0))
    }
    static MiS()
    {
        GiantController.EiS();
        GiantController.IiS = TimerSystem_1.TimerSystem.Forever(() =>
        {
            GiantController.TiS()
        }, GiantDefine_1.GiantDefine.SightTickIntervalMs)
    }
    static EiS()
    {
        void 0 !== GiantController.IiS && (TimerSystem_1.TimerSystem.Remove(GiantController.IiS); GiantController.IiS = void 0)
    }
    static TiS()
    {
        var t, o;
        e = ModelManager_1.ModelManager.GiantModel;
        void 0 !== e && (GiantBodyActor_1.GiantBodyActor.SetSightPlayingSpecial(0 !== e.GetCurrentMontageId()); e = GiantBodyActor_1.GiantBodyActor.GetSkeletalMesh(); t = Global_1.Global.BaseCharacter, void 0 !== e) && t?.IsValid() && ((o = GiantController.RiS).FromUeVector(t.D_K2_GetActorLocation()), GiantController.wiS.FromUeVector(e.D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(GiantDefine_1.GiantDefine.SightHeadBoneName))), o.SubtractionEqual(GiantController.wiS), o.IsNearlyZero() || (GiantController.LiS.FromUeQuat(e.K2_GetComponentQuaternion()), GiantController.LiS.Inverse(GiantController.LiS), GiantController.LiS.RotateVector(o, o), o.Normalize(), GiantBodyActor_1.GiantBodyActor.SetSightTargetDirect(o.X, o.Y, o.Z)))
    }
    static async PlayMontage(t, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 入口", ["giantAnimationId", t]);
        var e = ModelManager_1.ModelManager.GiantModel;
        if (void 0 === e) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 中止：model 未初始化");
        else
        {
            var n = e.GetCurrentMontageId();
            if (0 !== n)
            {
                if (!e.GetCurrentMontageCanBeInterrupt()) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 中止：当前 Montage 不可打断", ["currentId", n]));
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 打断当前 Montage", ["currentId", n]), GiantBodyActor_1.GiantBodyActor.StopCurrentMontage()
            }
            e.SetCurrentMontage(t, o.IsCanBeInterrupt ?? !1);
            var n = GiantConfig_1.GiantConfig.GetSpecialBaseIdleKey(t);
            r = n ?? ICommon_1.EGiantIdleType.Common;
            a = e.GetCurrentIdleKey();
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 解析基础 Idle", ["currentIdleKey", a], ["baseIdleKey", r], ["configured", void 0 !== n]), a !== r)
            {
                e.SetPendingRestoreIdleKey(a);
                var e = a === ICommon_1.EGiantIdleType.Common;
                a = r === ICommon_1.EGiantIdleType.Common;
                i = (e ? 0 : GiantDefine_1.GiantDefine.IdleEndDurationMs) + (a ? 0 : GiantDefine_1.GiantDefine.IdleStartDurationMs);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 播前切基础 Idle 并等待收势/起势", ["currentIsCommon", e], ["baseIsCommon", a], ["waitMs", i]), GiantController.SwitchAnimation(r, 4);
                const l = new CustomPromise_1.CustomPromise;
                if (TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        l.SetResult(void 0)
                    }, i), await l.Promise, !GiantBodyActor_1.GiantBodyActor.IsSpawned() || void 0 === ModelManager_1.ModelManager.GiantModel) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 等待后中止：actor 已销毁或 model 已清空", ["isSpawned", GiantBodyActor_1.GiantBodyActor.IsSpawned()], ["modelUndefined", void 0 === ModelManager_1.ModelManager.GiantModel]), ModelManager_1.ModelManager.GiantModel?.ClearCurrentMontage(), void ModelManager_1.ModelManager.GiantModel?.SetPendingRestoreIdleKey(void 0);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 等待完成，进入播放阶段")
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantPlayMontage, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] 触发播放", ["giantAnimationId", t], ["montagePath", o.MontagePath], ["canBeInterrupt", o.IsCanBeInterrupt ?? !1]);
            e = await GiantBodyActor_1.GiantBodyActor.PlayMontage(o.MontagePath);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] Montage 播放开始", ["giantAnimationId", t], ["isHoldAtEnd", e.IsHoldAtEnd]), e.IsHoldAtEnd ? ModelManager_1.ModelManager.GiantModel?.SetPendingRestoreIdleKey(void 0) : (await e.BlendOut; a = ModelManager_1.ModelManager.GiantModel?.GetCurrentIdleKey(); i = ModelManager_1.ModelManager.GiantModel?.GetCurrentMontageId() === t; o = ModelManager_1.ModelManager.GiantModel?.GetPendingRestoreIdleKey(); e = i && void 0 !== o && a === r && void 0 === n, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.PlayMontage] Montage 结束回调", ["giantAnimationId", t], ["idMatches", i], ["originIdleKey", o], ["currentIdleKeyAtBlendOut", a], ["restored", e]), i && (ModelManager_1.ModelManager.GiantModel?.ClearCurrentMontage(), e && GiantController.SwitchAnimation(o, 4), ModelManager_1.ModelManager.GiantModel?.SetPendingRestoreIdleKey(void 0)))
        }
    }
    static ReleaseHeldMontage()
    {
        var t = ModelManager_1.ModelManager.GiantModel;
        void 0 !== t && 0 !== t.GetCurrentMontageId() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.ReleaseHeldMontage] 解除卡末帧 Montage", ["currentId";
t.GetCurrentMontageId()]), GiantBodyActor_1.GiantBodyActor.StopCurrentMontage(), t.ClearCurrentMontage())
    }
    static SetBodyVisible(t)
    {
        var o = ModelManager_1.ModelManager.GiantModel;
        void 0 !== o && o.GetIsBodyVisible() !== t && (o.SetIsBodyVisible(t), GiantBodyActor_1.GiantBodyActor.SetBodyVisible(t), t || GiantController.ReleaseHeldMontage(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantBodyVisibilityChange, t))
    }
    static async TriggerResponseFunctions(t)
    {
        var o = [];
        for (const e of t) switch (e.Type)
        {
            case ICommon_1.EGiantResponseType.PlayAnimation:
                o.push(GiantController.FDy(e.GiantAnimationId));
                break;
            case ICommon_1.EGiantResponseType.PlayFlow:
                o.push(GiantController.o0S(e.FlowConfig))
        }
        await Promise.all(o)
    }
    static SendGiantDeliveryItemRequest(t, o, n)
    {
        var e, r;
        a = new Protocol_1.Aki.Protocol.IMy;
        a.PMy = t;
        a.MPs = {};
        for ([e, r] of o) a.MPs[e] = r;
        Net_1.Net.Call(23968, a; t =>
        {
            var o;
            e = ModelManager_1.ModelManager.GiantModel;
            void 0 !== e && void 0 !== t && void 0 !== t.DMy && (o = t.DMy.PMy; e.SetStableValue(o, t.DMy.AMy); e.SetStage(o, t.DMy.F6n - 1); e.SetEcoStatus(o, t.DMy.H6n)), n?.(t)
        })
    }
    static SendGiantMaxLevelDeliveryItemRequest(t, o, n)
    {
        var e, r;
        a = new Protocol_1.Aki.Protocol.yby;
        a.PMy = t;
        a.MPs = {};
        for ([e, r] of o) a.MPs[e] = r;
        Net_1.Net.Call(24688, a; t =>
        {
            var o;
            e = ModelManager_1.ModelManager.GiantModel;
            void 0 !== e && void 0 !== t && void 0 !== t.DMy && (o = t.DMy.PMy; e.SetStableValue(o, t.DMy.AMy); e.SetStage(o, t.DMy.F6n - 1); e.SetEcoStatus(o, t.DMy.H6n)), n?.(t)
        })
    }
    static SendGiantStableValueActivityRequest(e)
    {
        var t = new Protocol_1.Aki.Protocol.u$y;
        Net_1.Net.Call(18354, t; t =>
        {
            var o = ModelManager_1.ModelManager.GiantModel;
            void 0 !== o && void 0 !== t && o.SetGotRewardIds(t.C$y), e?.(t)
        })
    }
    static OpenUnlockConditionView(t)
    {
        const a = GiantConfig_1.GiantConfig.GetEcoUnlockConditionGroupId(t);
        a <= 0 || GiantController.SendConditionGroupStateRequest(a; o =>
        {
            var e = [];
            for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(a))
            {
                var n = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                if (void 0 !== n)
                {
                    let t = -1;
                    n.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(n.AccessId).SkipName), e.push(
                    {
                        ConditionId: r,
                        ConditionTextId: n.Description,
                        IsFinished: o.has(r),
                        AccessId: n.AccessId,
                        AccessType: t
                    })
                }
            }
            UiManager_1.UiManager.OpenView("CommonConditionView", new ConditionGroupData_1.ConditionGroupData(a, e))
        })
    }
    static SendConditionGroupStateRequest(r, a)
    {
        var t = new Protocol_1.Aki.Protocol.Ooy;
        t.Noy = 142;
        t.Ghu = [r], Net_1.Net.Call(16491, t; t =>
        {
            var o = new Set;
            if (void 0 !== t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                for (const e of t.Voy)
                    if (e.XBd === r)
                        for (const n of e.qS_) o.add(n);
            a(o)
        })
    }
    static NDy()
    {
        var t = GiantConfig_1.GiantConfig.GetGiantWorldInstanceId();
        return void 0 !== t && ModelManager_1.ModelManager.CreatureModel?.GetInstanceId() === t
    }
    static VDy()
    {
        var t = ModelManager_1.ModelManager.GiantModel;
        void 0 !== t && (GiantBodyActor_1.GiantBodyActor.SetBodyVisible(t.GetIsBodyVisible()), "" !== (t = t.GetCurrentIdleKey())) && (GiantBodyActor_1.GiantBodyActor.SetCurrentIdleAnimKey(t); t === ICommon_1.EGiantIdleType.Rest) && GiantController.kDy()
    }
    static HDy()
    {
        GiantBodyActor_1.GiantBodyActor.Spawn(() =>
        {
            GiantController.VDy(), GiantController.MiS()
        })
    }
    static jDy()
    {
        GiantController.EiS(), GiantController.GDy(), GiantBodyActor_1.GiantBodyActor.Destroy()
    }
    static async FDy(t)
    {
        var o = GiantConfig_1.GiantConfig.GetGiantAnimation(t);
        if (void 0 === o) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Giant", 19, "[GiantController] PlayAnimation 响应未查到注册", ["GiantAnimationId", t]);
        else switch (o.Type)
        {
            case ICommon_1.EGiantAnimationType.Idle:
                GiantController.SwitchAnimation(o.IdleType, 3);
                break;
            case ICommon_1.EGiantAnimationType.Special:
                await GiantController.PlayMontage(t, o)
        }
    }
    static async o0S(t)
    {
        const o = new CustomPromise_1.CustomPromise;
        FlowController_1.FlowController.StartFlowForTeleportTransition(t.FlowListName, t.FlowId, t.StateId, () =>
        {
            o.SetResult(void 0)
        }), await o.Promise
    }
}
exports.GiantController = GiantController, (_a = GiantController).DDy = t =>
{
    GiantController.SetBodyVisible(!t.UMy), GiantController.SwitchAnimation(GiantDefine_1.protoIdleToKey[t.xMy], 3);
    var o = ModelManager_1.ModelManager.GiantModel;
    if (void 0 !== o)
    {
        o.SetUnlockedDeliveryItems(t.v$y);
        for (const n of t.BMy)
        {
            var e = n.PMy;
            o.SetStableValue(e, n.AMy);
            o.SetStage(e, n.F6n - 1);
            o.SetEcoStatus(e, n.H6n)
        }
        for (const r of t.y$y) o.SetAccessState(r.p$y, r.qaS);
        o.SetAccessItemInfos(r.p$y, r.MPs)
    }
};
GiantController.ADy = t =>
{
    var o;
    e = [];
    for (const n of t.NMy) switch (n.qMy)
    {
        case Protocol_1.Aki.Protocol.qMy.Proto_PlayAnimation:
            void 0 !== n.OMy && e.push(
            {
                Type: ICommon_1.EGiantResponseType.PlayAnimation,
                GiantAnimationId: n.OMy.kMy
            });
            break;
        case Protocol_1.Aki.Protocol.qMy.Proto_PlayFlow:
            void 0 !== n.FMy && (o = n.FMy, e.push(
            {
                Type: ICommon_1.EGiantResponseType.PlayFlow,
                FlowConfig:
                {
                    FlowListName: o.v5n,
                    FlowId: o.M5n,
                    StateId: o.S5n
                }
            }))
    }
    GiantController.TriggerResponseFunctions(e)
};
GiantController.UDy = t =>
{
    GiantController.SetBodyVisible(t.tWn)
};
GiantController.xDy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && (o.SetStableValue(t.PMy, 0); o.SetStage(t.PMy, 0); o.SetEcoStatus(t.PMy, Protocol_1.Aki.Protocol.jMy.Proto_Noraml))
};
GiantController.QXy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.AddUnlockedDeliveryItems(t.v$y)
};
GiantController.XXy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && void 0 !== (t = t.M$y) && (o.SetAccessState(t.p$y, t.qaS); o.SetAccessItemInfos(t.p$y, t.MPs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, t.p$y, 0, 0))
};
GiantController.YXy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    if (void 0 !== o)
    {
        for (const e of t.y$y) o.SetAccessState(e.p$y, e.qaS);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, 0, 0, 0)
    }
};
GiantController.zXy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.SetTotalStableValue(t.dvs)
};
GiantController.TrS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.AddInteractedNodeIds(t.hKy)
};
GiantController.ofS = () =>
{
    ModelManager_1.ModelManager.GiantModel?.NotifyContentRedDotDirty()
};
GiantController.nye = async () =>
{
    await GiantConfig_1.GiantConfig.LoadSettingData(), GiantController.NDy() && GiantController.HDy()
};
GiantController.Cu1 = () =>
{
    GiantBodyActor_1.GiantBodyActor.IsSpawned() && (GiantController.jDy(), GiantConfig_1.GiantConfig.ClearSettingData())
};
GiantController.qDy = void 0;
GiantController.ODy = !0;
GiantController.IiS = void 0;
GiantController.wiS = Vector_1.Vector.Create();
GiantController.RiS = Vector_1.Vector.Create();
GiantController.LiS = Quat_1.Quat.Create();
//# sourceMappingURL=GiantController.js.map
