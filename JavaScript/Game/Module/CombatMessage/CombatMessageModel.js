"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var o;
    r = arguments.length;
    a = r < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (a = (r < 3 ? o(a) : 3 < r ? o(t, i, a) : o(t, i)) || a);
    return 3 < r && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombatMessageModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
Queue_1 = require("../../../Core/Container/Queue");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Macro_1 = require("../../../Core/Preprocessor/Macro");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
CombatDebugController_1 = require("../../Utils/CombatDebugController");
CombatLog_1 = require("../../Utils/CombatLog");
CombatMessageController_1 = require("./CombatMessageController");
BUFFER_TIME_RATE = 1.05;
TIME_BUFFER_SIZE = 20;
TIME_OFFSET_LERP_RATE = .1;
FIX_BUFFER_TIME = .08;
TIME_BUFFER_CHECK_COUNT_MIN = 5;
TIME_BUFFER_CHECK_TIME_MAX = 3;
MAX_FLUCTUATE = .5;
RECORD_UDP_MESSAGE_INTERNAL = .2;
MESSAGE_ID_MASK = 60n;
class CombatMessageBuffer
{
    constructor(e)
    {
        this.CreatureDataId = e;
        this.TimelineOffsetBase = 0;
        this.DesiredBuffer = 0;
        this.Buffer = 0;
        this.LastNotifyExecuteTime = 0;
        this.lwl = 0;
        this.yIt = new Queue_1.Queue
    }
    get TimelineOffset()
    {
        return this.TimelineOffsetBase + this.Buffer
    }
    get RemainBufferTime()
    {
        return this.LastNotifyExecuteTime - Time_1.Time.NowSeconds
    }
    AddToQueue(e, t, i, s)
    {
        var o, r, a;
        t ? (o = t?.GetComponent(60)) ? e ? (r = i.J8n) ? (a = t?.GetComponent(0); this.RecordMessageTime(r; a.GetPbDataId()); a = r + this.TimelineOffset, o.AddToQueue(e, i, s, a)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("MultiplayerCombat", 14, "[CombatMessageModel.Push]失败, messageTime非法", ["CreatureDataId";
this.CreatureDataId], ["id", e], ["messageTime", r]), CombatMessageController_1.CombatMessageController.Process(e, t, s, i)) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 14, "[CombatMessageModel.Push]失败, id非法", ["CreatureDataId";
this.CreatureDataId], ["id", e]) : CombatMessageController_1.CombatMessageController.Process(e, t, s, i) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 20, "[CombatMessageModel.Push]失败, entity非法", ["CreatureDataId";
this.CreatureDataId], ["id", e])
    }
    RecordMessageTime(e, t; i = !1)
    {
        var s = Time_1.Time.NowSeconds;
        o = ((!i || s - this.lwl > RECORD_UDP_MESSAGE_INTERNAL) && (this.yIt.Push([e, s]); this.yIt.Size >= TIME_BUFFER_SIZE && this.yIt.Pop(); this.lwl = s); this.IIt(), e + this.TimelineOffset);
        o > this.LastNotifyExecuteTime && (this.LastNotifyExecuteTime = o);
        this.ReportMoveDataReceiveInfo(s - e, t, i)
    }
    IIt()
    {
        if (0 !== this.yIt.Size)
        {
            let e = this.yIt.Size - 1;
            var o = this.yIt.Get(e);
            let t = o[1] - o[0];
            i = t;
            var r = o[0];
            let s = 0;
            for (; 0 < e; e--)
            {
                s++;
                var [a, h] = this.yIt.Get(e);
                if (s > TIME_BUFFER_CHECK_TIME_MAX && r - a > TIME_BUFFER_CHECK_COUNT_MIN) break;
                h = h - a;
                t > h ? t = h : i < h && (i = h)
            }
            o = i - t;
            o = MathUtils_1.MathUtils.Clamp(o, o, MAX_FLUCTUATE);
            this.TimelineOffsetBase = t, ModelManager_1.ModelManager.CombatMessageModel.MoveSyncUdpMode ? this.DesiredBuffer = o * BUFFER_TIME_RATE + ModelManager_1.ModelManager.CombatMessageModel.MoveSyncUdpSendInterval : this.DesiredBuffer = o * BUFFER_TIME_RATE + FIX_BUFFER_TIME;
            this.TIt(0)
        }
    }
    TIt(e = 0)
    {
        this.DesiredBuffer < this.Buffer ? this.Buffer = Math.max(this.DesiredBuffer; this.Buffer - e) : this.RemainBufferTime > e ? this.Buffer = Math.min(this.DesiredBuffer; this.Buffer + e) : this.Buffer = this.DesiredBuffer
    }
    OnTick(e)
    {
        this.TIt(e * TIME_OFFSET_LERP_RATE)
    }
    ReportMoveDataReceiveInfo(e, t, i)
    {
        t = {
            udp_mode: ModelManager_1.ModelManager.CombatMessageModel.MoveSyncUdpMode,
            creature_id: this.CreatureDataId,
            pb_data_id: t,
            offset: e,
            timeline_offset: this.TimelineOffsetBase,
            buffer: this.Buffer,
            desired_buffer: this.DesiredBuffer,
            remain_buffer: this.RemainBufferTime,
            udp_message: i
        };
        e = JSON.stringify(t);
        CombatDebugController_1.CombatDebugController.DataReport("MOVE_SYNC_RECEIVE_INFO", e)
    }
}
const COUNT_CONTEXT_REMOVE_DELAY = 500;
class CombatMessageModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.MoveSyncUdpMode = !0;
        this.MoveSyncUdpSendInterval = .03;
        this.MoveSyncUdpFullSampling = !1;
        this.CombatMessageSendPackMode = !0;
        this.CombatMessageSendInterval = .04;
        this.CombatMessageSendIntervalMulti = .03;
        this.CombatMessageSendLastTime = 0;
        this.zoh = 1;
        this.LIt = 0n;
        this.CombatMessageBufferMap = new Map;
        this.CombatMessageBufferMapByEntity = new Map;
        this.NeedPushMove = !1;
        this.MoveSyncSet = new Set;
        this.AnyEntityInFight = !1;
        this.AnyHateChange = !1;
        this.MessagePack = Protocol_1.Aki.Protocol.CombatMessage.sZn.create();
        this.Gul = !1;
        this.go_ = new Map;
        this.po_ = new Map;
        this.Mep = new Map;
        this.fo_ = new Map;
        this.Eep = new Map;
        this.vo_ = new Map;
        this.SkillDirtySet = new Set;
        this.yo_ = new Map;
        this.So_ = new Map
    }
    OnLeaveLevel()
    {
        return !(this.AnyEntityInFight = !1)
    }
    OnChangeMode()
    {
        return !(this.AnyEntityInFight = !1)
    }
    AddMoveSync(e)
    {
        return !this.MoveSyncSet.has(e) && (this.MoveSyncSet.add(e), !0)
    }
    DeleteMoveSync(e)
    {
        return !!this.MoveSyncSet.delete(e)
    }
    SetCombatMessageSwitch(e)
    {
        this.Gul = e
    }
    GenMessageId()
    {
        var e = ++this.LIt | BigInt(this.zoh) << MESSAGE_ID_MASK;
        return this.Gul && Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 36, "[GenMessageId]Debug", ["messageId", e]), e
    }
    SetLastPrefix(e)
    {
        this.zoh = e
    }
    SetLastMessageId(e)
    {
        this.LIt = e
    }
    GetMessageBuffer(t)
    {
        if (0 !== t)
        {
            let e = this.CombatMessageBufferMap.get(t);
            return e || (e = new CombatMessageBuffer(t); this.CombatMessageBufferMap.set(t, e)), e
        }
    }
    GetMessageBufferByEntityId(e)
    {
        return this.CombatMessageBufferMapByEntity.get(e)
    }
    SetEntityMap(e, t)
    {
        t = this.CombatMessageBufferMap.get(t);
        this.CombatMessageBufferMapByEntity.set(e, t)
    }
    TryClearSkillCount(e)
    {
        0 === (this.go_.get(e) ?? 0) && (this.go_.delete(e); this.po_.delete(e); this.Mep.delete(e); this.fo_.delete(e); this.Eep.delete(e); this.ClearDebugSkillContextInfo(e))
    }
    AddSkillRefCount(e)
    {
        var t;
        e && 0 < e && (t = this.go_.get(e) ?? 0; this.go_.set(e, t + 1); 0 === t) && (this.po_.set(e, 0); this.Mep.set(e, new Map); this.fo_.set(e, 0); this.Eep.set(e, new Map))
    }
    RemoveSkillRefCount(e)
    {
        var t;
        e && 0 < e && void 0 !== (t = this.go_.get(e)) && (this.go_.set(e, --t), t <= 0) && this.SkillDirtySet.add(e)
    }
    OnBulletAdded(e, t, i)
    {
        this.AddSkillRefCount(e), t && 0 < t && (this.vo_.set(t, 0); this.RecordDebugBulletContextInfo(t, i))
    }
    OnBulletRemoved(e, t)
    {
        this.RemoveSkillRefCount(e), t && 0 < t && (TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.vo_.delete(t)
        }, COUNT_CONTEXT_REMOVE_DELAY); this.ClearDebugBulletContextInfo(t))
    }
    RecordDebugSkillContextInfo(e, t)
    {
        !Info_1.Info.IsBuildDevelopmentOrDebug || !e || e <= 0 || this.yo_.set(e, t)
    }
    ClearDebugSkillContextInfo(e)
    {
        !Info_1.Info.IsBuildDevelopmentOrDebug || !e || e <= 0 || TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.yo_.delete(e)
        }, COUNT_CONTEXT_REMOVE_DELAY)
    }
    RecordDebugBulletContextInfo(e, t)
    {
        !Info_1.Info.IsBuildDevelopmentOrDebug || !e || e <= 0 || this.So_.set(e, t)
    }
    ClearDebugBulletContextInfo(e)
    {
        !Info_1.Info.IsBuildDevelopmentOrDebug || !e || e <= 0 || TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.So_.delete(e)
        }, COUNT_CONTEXT_REMOVE_DELAY)
    }
    AddSkillHitCount(e)
    {
        if (e && !(e <= 0))
        {
            var t = this.po_.get(e);
            if (void 0 !== t) return this.po_.set(e, t + 1), t + 1;
            CombatLog_1.CombatLog.Warn("Message", void 0, "技能命中计数器不存在", ["skillContextId", e])
        }
    }
    AddSkillHitCountByVictim(e, t)
    {
        if (e && !(e <= 0))
        {
            var i;
            s = this.Mep.get(e);
            if (void 0 !== s) return i = s.get(t) ?? 0, s.set(t, i + 1), i + 1;
            CombatLog_1.CombatLog.Warn("Message", void 0, "技能对受害者命中计数器不存在", ["skillContextId", e])
        }
    }
    AddSkillDamageCount(e)
    {
        if (e && !(e <= 0))
        {
            var t = this.fo_.get(e);
            if (void 0 !== t) return this.fo_.set(e, t + 1), t + 1;
            CombatLog_1.CombatLog.Warn("Message", void 0, "技能伤害计数器不存在", ["skillContextId", e])
        }
    }
    AddSkillDamageCountByVictim(e, t)
    {
        if (e && !(e <= 0))
        {
            var i;
            s = this.Eep.get(e);
            if (void 0 !== s) return i = s.get(t) ?? 0, s.set(t, i + 1), i + 1;
            CombatLog_1.CombatLog.Warn("Message", void 0, "技能对受害者伤害计数器不存在", ["skillContextId", e])
        }
    }
    AddBulletDamageCount(e)
    {
        if (e && !(e <= 0))
        {
            var t = this.vo_.get(e);
            if (void 0 !== t) return this.vo_.set(e, t + 1), t + 1;
            CombatLog_1.CombatLog.Warn("Message", void 0, "子弹命中计数器不存在", ["bulletContextId", e])
        }
    }
    GetDebugCountInfo()
    {
        if (!Info_1.Info.IsBuildDevelopmentOrDebug) return "";
        let e = "";
        for (var [t, i] of this.po_)
        {
            var s = this.yo_.get(t) ?? "未知";
            e += `技能${s}(上下文Id${t}) 当前命中次数` + i
        }
        for (var [o, r] of this.Mep)
        {
            var a, h;
            _ = this.yo_.get(o) ?? "未知";
            for ([a, h] of r) e += `技能${_}(上下文Id${o}) 对受害者${a} 当前命中次数` + h
        }
        for (var [n, l] of this.fo_)
        {
            var M = this.yo_.get(n) ?? "未知";
            e += `技能${M}(上下文Id${n}) 当前造成结算次数` + l
        }
        for (var [C, u] of this.Eep)
        {
            var d, f;
            E = this.yo_.get(C) ?? "未知";
            for ([d, f] of u) e += `技能${E}(上下文Id${C}) 对受害者${d} 当前造成结算次数` + f
        }
        for (var [g, m] of this.vo_)
        {
            var I = this.So_.get(g) ?? "未知";
            e += `子弹${I}(上下文Id${g}) 当前造成结算次数` + m
        }
        return e
    }
}
__decorate([Macro_1.MethodPruner], CombatMessageModel.prototype, "RecordDebugSkillContextInfo", null), __decorate([Macro_1.MethodPruner], CombatMessageModel.prototype, "ClearDebugSkillContextInfo", null), __decorate([Macro_1.MethodPruner], CombatMessageModel.prototype, "RecordDebugBulletContextInfo", null), __decorate([Macro_1.MethodPruner], CombatMessageModel.prototype, "ClearDebugBulletContextInfo", null), __decorate([Macro_1.MethodPruner], CombatMessageModel.prototype, "GetDebugCountInfo", null);
exports.CombatMessageModel = CombatMessageModel;
//# sourceMappingURL=CombatMessageModel.js.map
