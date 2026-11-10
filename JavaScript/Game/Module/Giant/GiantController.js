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
        Net_1.Net.Register(29120, GiantController.rqy), Net_1.Net.Register(18571, GiantController.oqy), Net_1.Net.Register(17776, GiantController.nqy), Net_1.Net.Register(29556, GiantController.sqy), Net_1.Net.Register(25972, GiantController.SsS), Net_1.Net.Register(25359, GiantController.MsS), Net_1.Net.Register(23920, GiantController.EsS), Net_1.Net.Register(27023, GiantController.IsS), Net_1.Net.Register(18243, GiantController.ddS)
    }
    static Npi()
    {
        Net_1.Net.UnRegister(29120), Net_1.Net.UnRegister(18571), Net_1.Net.UnRegister(17776), Net_1.Net.UnRegister(29556), Net_1.Net.UnRegister(25972), Net_1.Net.UnRegister(25359), Net_1.Net.UnRegister(23920), Net_1.Net.UnRegister(27023), Net_1.Net.UnRegister(18243)
    }
    static sCe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, GiantController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, GiantController.Cu1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetNewItem, GiantController.HRS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemoveItemRedDot, GiantController.HRS)
    }
    static aCe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, GiantController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, GiantController.Cu1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetNewItem, GiantController.HRS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemoveItemRedDot, GiantController.HRS)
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
        void 0 !== n && (e = n.GetCurrentIdleKey()) !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Giant", 19, "[GiantController.SwitchAnimation] SwitchAnimation", ["target", t]); n.SetCurrentIdleKey(t), GiantBodyActor_1.GiantBodyActor.SetCurrentIdleAnimKey(t), GiantController.aqy(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantIdleChange, e, t, o))
    }
    static aqy(t, o)
    {
        t = t === ICommon_1.EGiantIdleType.Rest;
        o = o === ICommon_1.EGiantIdleType.Rest;
        t != o && (o ? GiantController.hqy() : GiantController.lqy())
    }
    static hqy()
    {
        GiantController.lqy();
        var t = GiantConfig_1.GiantConfig.GetRestLoopAnimSwitchTimeSeconds();
        void 0 !== t && (GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(!0); GiantController._qy = TimerSystem_1.TimerSystem.Forever(() =>
        {
            GiantController.uqy = !GiantController.uqy, GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(GiantController.uqy)
        }, 1e3 * t))
    }
    static lqy()
    {
        void 0 !== GiantController._qy && (TimerSystem_1.TimerSystem.Remove(GiantController._qy); GiantController._qy = void 0; GiantController.uqy = !0, GiantBodyActor_1.GiantBodyActor.SetRestVariantIsA(!0))
    }
    static YuS()
    {
        GiantController.zuS();
        GiantController.JuS = TimerSystem_1.TimerSystem.Forever(() =>
        {
            GiantController.ZuS()
        }, GiantDefine_1.GiantDefine.SightTickIntervalMs)
    }
    static zuS()
    {
        void 0 !== GiantController.JuS && (TimerSystem_1.TimerSystem.Remove(GiantController.JuS); GiantController.JuS = void 0)
    }
    static ZuS()
    {
        var t, o;
        e = ModelManager_1.ModelManager.GiantModel;
        void 0 !== e && (GiantBodyActor_1.GiantBodyActor.SetSightPlayingSpecial(0 !== e.GetCurrentMontageId()); e = GiantBodyActor_1.GiantBodyActor.GetSkeletalMesh(); t = Global_1.Global.BaseCharacter, void 0 !== e) && t?.IsValid() && ((o = GiantController.ecS).FromUeVector(t.D_K2_GetActorLocation()), GiantController.tcS.FromUeVector(e.D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(GiantDefine_1.GiantDefine.SightHeadBoneName))), o.SubtractionEqual(GiantController.tcS), o.IsNearlyZero() || (GiantController.icS.FromUeQuat(e.K2_GetComponentQuaternion()), GiantController.icS.Inverse(GiantController.icS), GiantController.icS.RotateVector(o, o), o.Normalize(), GiantBodyActor_1.GiantBodyActor.SetSightTargetDirect(o.X, o.Y, o.Z)))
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
                o.push(GiantController.cqy(e.GiantAnimationId));
                break;
            case ICommon_1.EGiantResponseType.PlayFlow:
                o.push(GiantController.HbS(e.FlowConfig))
        }
        await Promise.all(o)
    }
    static SendGiantDeliveryItemRequest(t, o, n)
    {
        var e, r;
        a = new Protocol_1.Aki.Protocol.nby;
        a.uby = t;
        a.MPs = {};
        for ([e, r] of o) a.MPs[e] = r;
        Net_1.Net.Call(26525, a; t =>
        {
            var o;
            e = ModelManager_1.ModelManager.GiantModel;
            void 0 !== e && void 0 !== t && void 0 !== t.cby && (o = t.cby.uby; e.SetStableValue(o, t.cby.dby); e.SetStage(o, t.cby.F6n - 1); e.SetEcoStatus(o, t.cby.H6n)), n?.(t)
        })
    }
    static SendGiantMaxLevelDeliveryItemRequest(t, o, n)
    {
        var e, r;
        a = new Protocol_1.Aki.Protocol.Rky;
        a.uby = t;
        a.MPs = {};
        for ([e, r] of o) a.MPs[e] = r;
        Net_1.Net.Call(24629, a; t =>
        {
            var o;
            e = ModelManager_1.ModelManager.GiantModel;
            void 0 !== e && void 0 !== t && void 0 !== t.cby && (o = t.cby.uby; e.SetStableValue(o, t.cby.dby); e.SetStage(o, t.cby.F6n - 1); e.SetEcoStatus(o, t.cby.H6n)), n?.(t)
        })
    }
    static SendGiantStableValueActivityRequest(e)
    {
        var t = new Protocol_1.Aki.Protocol.$eS;
        Net_1.Net.Call(20090, t; t =>
        {
            var o = ModelManager_1.ModelManager.GiantModel;
            void 0 !== o && void 0 !== t && o.SetGotRewardIds(t.JeS), e?.(t)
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
        var t = new Protocol_1.Aki.Protocol.hsy;
        t._sy = 142;
        t.Ghu = [r], Net_1.Net.Call(25810, t; t =>
        {
            var o = new Set;
            if (void 0 !== t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                for (const e of t.usy)
                    if (e.XBd === r)
                        for (const n of e.qS_) o.add(n);
            a(o)
        })
    }
    static dqy()
    {
        var t = GiantConfig_1.GiantConfig.GetGiantWorldInstanceId();
        return void 0 !== t && ModelManager_1.ModelManager.CreatureModel?.GetInstanceId() === t
    }
    static mqy()
    {
        var t = ModelManager_1.ModelManager.GiantModel;
        void 0 !== t && (GiantBodyActor_1.GiantBodyActor.SetBodyVisible(t.GetIsBodyVisible()), "" !== (t = t.GetCurrentIdleKey())) && (GiantBodyActor_1.GiantBodyActor.SetCurrentIdleAnimKey(t); t === ICommon_1.EGiantIdleType.Rest) && GiantController.hqy()
    }
    static gqy()
    {
        GiantBodyActor_1.GiantBodyActor.Spawn(() =>
        {
            GiantController.mqy(), GiantController.YuS()
        })
    }
    static fqy()
    {
        GiantController.zuS(), GiantController.lqy(), GiantBodyActor_1.GiantBodyActor.Destroy()
    }
    static async cqy(t)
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
    static async HbS(t)
    {
        const o = new CustomPromise_1.CustomPromise;
        FlowController_1.FlowController.StartFlowForTeleportTransition(t.FlowListName, t.FlowId, t.StateId, () =>
        {
            o.SetResult(void 0)
        }), await o.Promise
    }
}
exports.GiantController = GiantController, (_a = GiantController).rqy = t =>
{
    GiantController.SetBodyVisible(!t.mby), GiantController.SwitchAnimation(GiantDefine_1.protoIdleToKey[t.gby], 3);
    var o = ModelManager_1.ModelManager.GiantModel;
    if (void 0 !== o)
    {
        o.SetUnlockedDeliveryItems(t.ttS);
        for (const n of t.fby)
        {
            var e = n.uby;
            o.SetStableValue(e, n.dby);
            o.SetStage(e, n.F6n - 1);
            o.SetEcoStatus(e, n.H6n)
        }
        for (const r of t.itS) o.SetAccessState(r.etS, r.I0S);
        o.SetAccessItemInfos(r.etS, r.MPs)
    }
};
GiantController.oqy = t =>
{
    var o;
    e = [];
    for (const n of t.Mby) switch (n.vby)
    {
        case Protocol_1.Aki.Protocol.vby.Proto_PlayAnimation:
            void 0 !== n.yby && e.push(
            {
                Type: ICommon_1.EGiantResponseType.PlayAnimation,
                GiantAnimationId: n.yby.Cby
            });
            break;
        case Protocol_1.Aki.Protocol.vby.Proto_PlayFlow:
            void 0 !== n.Sby && (o = n.Sby, e.push(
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
GiantController.nqy = t =>
{
    GiantController.SetBodyVisible(t.tWn)
};
GiantController.sqy = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && (o.SetStableValue(t.uby, 0); o.SetStage(t.uby, 0); o.SetEcoStatus(t.uby, Protocol_1.Aki.Protocol.Tby.Proto_Noraml))
};
GiantController.SsS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.AddUnlockedDeliveryItems(t.ttS)
};
GiantController.MsS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && void 0 !== (t = t.rtS) && (o.SetAccessState(t.etS, t.I0S); o.SetAccessItemInfos(t.etS, t.MPs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, t.etS, 0, 0))
};
GiantController.EsS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    if (void 0 !== o)
    {
        for (const e of t.itS) o.SetAccessState(e.etS, e.I0S);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, 0, 0, 0)
    }
};
GiantController.IsS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.SetTotalStableValue(t.dvs)
};
GiantController.ddS = t =>
{
    var o = ModelManager_1.ModelManager.GiantModel;
    void 0 !== o && o.AddInteractedNodeIds(t.BrS)
};
GiantController.HRS = () =>
{
    ModelManager_1.ModelManager.GiantModel?.NotifyContentRedDotDirty()
};
GiantController.nye = async () =>
{
    await GiantConfig_1.GiantConfig.LoadSettingData(), GiantController.dqy() && GiantController.gqy()
};
GiantController.Cu1 = () =>
{
    GiantBodyActor_1.GiantBodyActor.IsSpawned() && (GiantController.fqy(), GiantConfig_1.GiantConfig.ClearSettingData())
};
GiantController._qy = void 0;
GiantController.uqy = !0;
GiantController.JuS = void 0;
GiantController.tcS = Vector_1.Vector.Create();
GiantController.ecS = Vector_1.Vector.Create();
GiantController.icS = Quat_1.Quat.Create();
//# sourceMappingURL=GiantController.js.map
