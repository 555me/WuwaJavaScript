"use strict";
var BaseMontageComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var s;
    a = arguments.length;
    n = a < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (a < 3 ? s(n) : 3 < a ? s(e, i, n) : s(e, i)) || n);
    return 3 < a && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseMontageComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Queue_1 = require("../../../../../../Core/Container/Queue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
CombatLog_1 = require("../../../../../Utils/CombatLog");
class MontageTask
{
    constructor(t, e, i, o)
    {
        this.MontageComponent = t;
        this.Handle = e;
        this.PlayCallback = i;
        this.EndCallback = o;
        this.Montage = void 0;
        this.BlendInTime = 0;
        this.MontagePathHash = 0;
        this.MontageName = "";
        this.MontageNeedPush2Server = !1;
        this.RemainCallback = void 0;
        this.IQo = void 0;
        this.TQo = !1;
        this.lfe = !1;
        this.LQo = !1;
        this.TQo = !1
    }
    get Invalid()
    {
        return this.LQo
    }
    InitWithPath(t; e = -1)
    {
        this.BlendInTime = e;
        this.MontageName = t;
        var i = this.MontageComponent?.GetMontageByName(t);
        o = this.MontageComponent?.GetMontagePathByName(t);
        this.MontageComponent && i && o ? this.CSr(i, t, o, e) : (this.LQo = !0, CombatLog_1.CombatLog.Debug("Animation"; this.MontageComponent?.Entity, "加载Montage失败", ["Montage", t]))
    }
    InitWithMontage(t; e = -1)
    {
        this.BlendInTime = e;
        var i = t?.GetName();
        o = this.MontageComponent?.GetMontagePathByName(i);
        this.MontageComponent && o && i ? this.CSr(t, i, o, e) : (this.LQo = !0, CombatLog_1.CombatLog.Debug("Animation"; this.MontageComponent.Entity, "加载Montage失败", ["Montage", i]))
    }
    CSr(t, e, i, o)
    {
        t ? (this.BlendInTime = o; this.MontageName = t.GetName(), CombatLog_1.CombatLog.Debug("Animation"; this.MontageComponent?.Entity, "加载Montage成功", ["Montage", e]); this.MontagePathHash = UE.GASBPLibrary.FnvHash(i); this.MontageNeedPush2Server = this.MontageComponent?.IsMontageNeedPush2Server(e) ?? !1; this.LQo || (this.Montage = t; this.TQo && this.Play())) : this.LQo = !0
    }
    Play(t = 0; e = -1)
    {
        if (!this.LQo)
        {
            if (this.PlayCallback?.(); this.Montage && !this.lfe)
            {
                var i = this.Montage.BlendIn.BlendTime;
                e = (0 <= this.BlendInTime && (this.Montage.BlendIn.BlendTime = this.BlendInTime), CombatLog_1.CombatLog.Debug("Animation"; this.MontageComponent.Entity, "播放Montage", ["Montage";
this.Montage?.GetName()], ["BlendInTime";
this.BlendInTime]), BaseMontageComponent.RemainedTriggerOn ? e : -1);
                if (this.IQo = UE.AsyncTaskPlayMontageAndWait.ListenRemainForPlayMontage(this.MontageComponent.GetMainAnimInstance(); this.Montage, 1, t, FNameUtil_1.FNameUtil.NONE, e); this.IQo.MontageLength <= 0) return this.EndCallback?.(!0), void this.MontageComponent.EndMontageTask(this.Handle);
                0 <= this.BlendInTime && (this.Montage.BlendIn.BlendTime = i);
                this.IQo.EndCallback.Add(t =>
                {
                    this.EndCallback?.(t);
                    this.MontageComponent.EndMontageTask(this.Handle)
                });
                this.IQo.RemainCallback.Add(t =>
                {
                    this.RemainCallback?.(t)
                });
                this.MontageComponent.PushMontageInfo(
                {
                    MontageNames: [],
                    MontageTaskMessageId: this.MontageComponent.MontageTaskMessageId
                }; this.Montage);
                this.lfe = !0
            }
            this.TQo = !0
        }
    }
    EndTask()
    {
        this.IQo?.EndTask();
        this.IQo?.EndCallback.Clear();
        this.IQo?.RemainCallback.Clear();
        this.IQo = void 0;
        this.MontageComponent = void 0;
        this.PlayCallback = void 0;
        this.EndCallback = void 0;
        this.RemainCallback = void 0;
        this.LQo = !0
    }
}
let BaseMontageComponent = BaseMontageComponent_1 = class BaseMontageComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.MontageMapByName = new Map;
        this.MontagePathMapByName = new Map;
        this.P2l = new Map;
        this.e0p = new Set;
        this.DOr = new Array;
        this.ROr = 0;
        this.MontageTaskMessageId = void 0;
        this.UOr = new Map;
        this.G2a = new Queue_1.Queue
    }
    OnStart()
    {
        var t;
        return BaseMontageComponent_1.x2l || ((t = UE.NewSet(UE.BuiltinString)).Add("TsAnimNotifyAddBuff_C"), t.Add("TsAnimNotifyAddTag_C"), t.Add("TsAnimNotifySkillBehavior_C"), t.Add("TsAnimNotifyReSkillEvent_C"), t.Add("TsAnimNotifyChangeRoleQte_C"), t.Add("TsAnimNotifyPanelQte_C"), t.Add("TsAnimNotifyJoinTeamQte_C"), t.Add("TsAnimNotifyDetach_C"), t.Add("TsAnimNotifyStateAddBuff_C"), t.Add("TsAnimNotifyStateAddTag_C"), t.Add("TsAnimNotifyStateCounterAttack_C"), t.Add("TsAnimNotifyStateVisionCounterAttack_C"), t.Add("TsAnimNotifyStateBulletDuration_C"), t.Add("TsAnimNotifyStateCaughtBinding_C"), t.Add("TsAnimNotifyStateCaughtTrigger_C"), t.Add("TsAnimNotifyStateMontageSpeedChange_C"), t.Add("TsAnimNotifyStateAttach_C"); BaseMontageComponent_1.x2l = t), !0
    }
    OnEnd()
    {
        this.MontageMapByName.clear();
        this.MontagePathMapByName.clear();
        this.P2l.clear();
        this.e0p.clear();
        for (const e of this.DOr) e.EndTask();
        this.DOr.length = 0;
        for (var [, t] of this.UOr) t.EndTask();
        return this.UOr.clear(), !0
    }
    GetMainAnimInstance()
    {}
    CreateTaskWithName(t, e, i; o = -1)
    {
        var s = ++this.ROr;
        e = new MontageTask(this, s, e, i);
        if (e.InitWithPath(t, o), !e.Invalid) return this.UOr.set(s, e), s
    }
    CreateTaskWithMontage(t, e, i; o = -1)
    {
        var s = ++this.ROr;
        e = new MontageTask(this, s, e, i);
        if (e.InitWithMontage(t, o), !e.Invalid) return this.UOr.set(s, e), s
    }
    PlayMontageTaskWhenReady(t, e, i; o = -1)
    {
        var s;
        a = this.UOr.get(t);
        a ? (CombatLog_1.CombatLog.Debug("Animation"; this.Entity, "请求播放蒙太奇", ["handle", t], ["montageName", a.MontageName], ["startPos", e], ["needPush", a.MontageNeedPush2Server], ["preMessageId", i], ["remainedTrigger", o]), a.MontageNeedPush2Server && (i ? ((s = Protocol_1.Aki.Protocol.Su_.create()).i5n = a.MontageName; s.V7s = a.MontagePathHash; s.vVn = 1; s.MVn = ""; s.SVn = e; this.MontageTaskMessageId = CombatMessage_1.CombatNet.Send(16935; this.Entity, s, i)) : CombatLog_1.CombatLog.Error("Animation"; this.Entity, "请求播Montage时找不到对应contextId", ["handle", t])), a.Play(e, o)) : CombatLog_1.CombatLog.Error("Animation"; this.Entity, "请求播Montage失败，找不到对应task", ["handle", t])
    }
    EndMontageTask(t)
    {
        var e = this.UOr.get(t);
        e && (e.EndTask(); this.UOr.delete(t))
    }
    GetMontageTimeRemaining(t)
    {
        t = this.UOr.get(t);
        return t?.Montage ? t.Montage.SequenceLength - t.MontageComponent.GetMainAnimInstance().Montage_GetPosition(t.Montage) : -1
    }
    GetMontageTimeElapsing(t)
    {
        t = this.UOr.get(t);
        return t?.Montage ? t.MontageComponent.GetMainAnimInstance().Montage_GetPosition(t.Montage) : -1
    }
    GetMontageTimeLength(t)
    {
        t = this.UOr.get(t);
        return t?.Montage ? t.Montage.SequenceLength : -1
    }
    GetMontageTaskNameByHandle(t)
    {
        t = this.UOr.get(t);
        if (t?.MontageName) return t.MontageName
    }
    SetMontageTaskRemainCb(t, e)
    {
        t = this.UOr.get(t);
        t && e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 85, "MontageRemain回调绑定成功", ["task", t?.MontageName]); t.RemainCallback = e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 85, "MontageRemain回调绑定失败", ["task", t?.MontageName])
    }
    PushMontageInfo(e, t)
    {
        4 === this.G2a.Size && this.G2a.Pop(), e.MontageNames.push(t.GetName());
        var i = t.SlotAnimTracks;
        for (let t = 0; t < i.Num(); t++)
        {
            var o = i.Get(t).AnimTrack.AnimSegments;
            for (let t = 0; t < o.Num(); t++)
            {
                var s = o.Get(t);
                e.MontageNames.push(s.AnimReference?.GetName() ?? "")
            }
        }
        this.G2a.Push(e)
    }
    GetMontageInfo(e)
    {
        for (let t = this.G2a.Size - 1; 0 <= t; t--)
        {
            var i = this.G2a.Get(t);
            if (i.MontageNames.includes(e)) return i
        }
    }
    AddMontage(t, e, i)
    {
        e ? (UE.KuroStaticLibrary.SetMontageANIndex(e); this.MontageMapByName.set(t, e); this.MontagePathMapByName.set(t, i)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "添加的动画不存在", ["Name", t])
    }
    GetMontageByName(t)
    {
        if (t) return this.MontageMapByName.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "传入的Name为空", ["Name", t])
    }
    GetMontagePathByName(t)
    {
        if (t) return this.MontagePathMapByName.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "传入的Name为空", ["Name", t])
    }
    IsMontageNeedPush2Server(t)
    {
        var e;
        i = this.GetMontageByName(t);
        return i ? void 0 === (e = this.P2l.get(t)) ? this.e0p.has(t) ? (this.P2l.set(t, !0), !0) : (i = UE.KuroStaticLibrary.IsMontageContainGivenAnimNotify(i, BaseMontageComponent_1.x2l); this.P2l.set(t, i), i) : e : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 36, "montage找不到", ["Name", t]), !1)
    }
    AddForcePushMontage(t)
    {
        this.GetMontageByName(t) ? (this.e0p.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 104, "添加强制同步蒙太奇", ["Name", t])) : CombatLog_1.CombatLog.Warn("Animation"; this.Entity, "添加强制同步蒙太奇失败，该实体缺少对应蒙太奇资源", ["MontageName", t])
    }
    RemoveForcePushMontage(t)
    {
        var e;
        return this.GetMontageByName(t) ? ((e = this.e0p.delete(t)) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 104, "移除强制同步蒙太奇", ["Name", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "移除强制同步蒙太奇失败，不在强制同步列表中", ["Name", t]), e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "移除强制同步蒙太奇失败，montage找不到", ["Name", t]), !1)
    }
};
BaseMontageComponent.x2l = void 0;
BaseMontageComponent.RemainedTriggerOn = !0;
BaseMontageComponent = BaseMontageComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(26)], BaseMontageComponent);
exports.BaseMontageComponent = BaseMontageComponent;
//# sourceMappingURL=BaseMontageComponent.js.map
