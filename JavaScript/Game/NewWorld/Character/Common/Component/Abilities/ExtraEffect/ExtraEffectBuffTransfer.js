"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var r;
    n = arguments.length;
    f = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(e, t, i, s);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (f = (n < 3 ? r(f) : 3 < n ? r(t, i, f) : r(t, i)) || f);
    return 3 < n && f && Object.defineProperty(t, i, f), f
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExtraEffectBuffTransfer = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ExtraEffectBuffTransfer extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AbnormalDamageType = -1;
        this.BuffIds = [];
        this.RecordDuration = 0;
        this.EffectInternal = 0;
        this.BuffTransferRecords = [];
        this.KillRecord = void 0;
        this.NextExecutionTime = -1;
        this.RecordValidTime = -1;
        this.BuffStack = [];
        this.AbnormalMessageId = 0n;
        this.OnDamageEvent = (e, t, i, s) =>
        {
            s.IsTargetKilled || this.HandleDamageOrKillEvent(e, t, i, s)
        };
        this.OnKillEvent = (e, t, i, s) =>
        {
            this.HandleDamageOrKillEvent(e, t, i, s)
        }
    }
    InitParameters(e)
    {
        this.BuffIds = e.ExtraEffectParameters[0].split("#").map(e => Number(e));
        this.RecordDuration = Number(e.ExtraEffectParameters[1]) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.EffectInternal = Number(e.ExtraEffectParameters[2]) * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.AbnormalMessageId = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId();
        this.AbnormalDamageType = CommonParamById_1.configCommonParamById.GetIntConfig("AbnormalDamageType") ?? -1
    }
    OnCreated()
    {
        var e = this.OwnerEntity;
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnDamageEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnDamageEvent), e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnKillEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnKillEvent)
    }
    GetEffectiveMessageIds(e)
    {
        return e.SkillMessageId && e.BulletMessageId ?
        {
            SkillMessageId: e.SkillMessageId,
            BulletMessageId: e.BulletMessageId,
            IsAbnormalDamage: !1
        } : e.DamageType === this.AbnormalDamageType ?
        {
            SkillMessageId: this.AbnormalMessageId,
            BulletMessageId: this.AbnormalMessageId,
            IsAbnormalDamage: !0
        } :
        {
            SkillMessageId: void 0,
            BulletMessageId: void 0,
            IsAbnormalDamage: !1
        }
    }
    AddBuff(e, t)
    {
        var i = t.BuffStack;
        if (!t.TransferEntity.has(e.Entity.Id))
        {
            for (var [s, r] of this.BuffIds.entries()) 0 < i[s] && e.AddIterativeBuff(r; this.Buff, i[s], !0, "buff的82额外效果:Buff转移");
            t.TransferEntity.add(e.Entity.Id)
        }
    }
    GetBuffStack(e)
    {
        let t = !1;
        for (var [i, s] of this.BuffIds.entries())
        {
            s = e.GetBuffTotalStackById(s);
            t = t || 0 < s;
            this.BuffStack[i] = s
        }
        return t
    }
    UpdateMaxBuffStack(e, t)
    {
        var i, s;
        r = t.BuffStack;
        let n = !1;
        for ([i, s] of this.BuffIds.entries())
        {
            var f = e.GetBuffTotalStackById(s);
            f > r[i] && (r[i] = f; n = !0)
        }
        return n
    }
    HandleDamageOrKillEvent(e, t, i, s)
    {
        if (this.CheckAuthority())
        {
            const
            {
                SkillMessageId: f,
                BulletMessageId: a,
                IsAbnormalDamage: o
            } = this.GetEffectiveMessageIds(i);
            if (void 0 !== f && void 0 !== a)
            {
                i = t.GetComponent(234);
                if (i)
                {
                    var r = this.BuffTransferRecords.findIndex(e => e.RecordSkillMessageId === f);
                    n = this.BuffTransferRecords.findIndex(e => e.TargetSkillMessageId === f);
                    if (-1 !== n && n === this.BuffTransferRecords.length - 1) this.AddBuff(i; this.BuffTransferRecords[n]);
                    else if (-1 === r && -1 === n) return !this.KillRecord || Time_1.Time.FlowTime > this.RecordValidTime ? !(this.NextExecutionTime > Time_1.Time.FlowTime) && s.IsTargetKilled && this.GetBuffStack(i) ? (this.KillRecord = {
                        BulletMessageId: a,
                        RecordSkillMessageId: f,
                        BuffStack: [...this.BuffStack],
                        TargetSkillMessageId: 0n,
                        TransferEntity: new Set,
                        IsAbnormalDamage: o,
                        VictimEntityId: t.Id
                    }, void(this.RecordValidTime = Time_1.Time.FlowTime + this.RecordDuration)) : void 0 : void(this.KillRecord.RecordSkillMessageId === f && this.KillRecord.BulletMessageId === a || o ? s.IsTargetKilled && (this.UpdateMaxBuffStack(i; this.KillRecord) && (this.RecordValidTime = Time_1.Time.FlowTime + this.RecordDuration); this.KillRecord.IsAbnormalDamage = this.KillRecord.IsAbnormalDamage || o) : this.KillRecord.VictimEntityId !== t.Id && (this.AddBuff(i; this.KillRecord); this.NextExecutionTime = Time_1.Time.FlowTime + this.EffectInternal; this.KillRecord.TargetSkillMessageId = f; this.BuffTransferRecords.push(this.KillRecord); this.KillRecord.IsAbnormalDamage && (this.AbnormalMessageId = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId()); this.KillRecord = void 0; this.BuffTransferRecords.length > ExtraEffectBuffTransfer.MaxRecordCount) && this.BuffTransferRecords.shift())
                }
            }
        }
    }
    OnRemoved(e)
    {
        var t = this.OwnerEntity;
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharDamage; this.OnDamageEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharDamage; this.OnDamageEvent), t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharKillTarget; this.OnKillEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharKillTarget; this.OnKillEvent)
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        return `buff持有者击杀拥有buff ${this.BuffIds}时记录buff层数,${this.RecordDuration/CommonDefine_1.MILLIONSECOND_PER_SECOND}秒内的下一次技能伤害的所有目标都会叠加buff的层数,每轮循环的CD为` + this.EffectInternal / CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
}
ExtraEffectBuffTransfer.MaxRecordCount = 5, __decorate([Macro_1.MethodPruner], ExtraEffectBuffTransfer.prototype, "GetDebugEffectString", null);
exports.ExtraEffectBuffTransfer = ExtraEffectBuffTransfer;
//# sourceMappingURL=ExtraEffectBuffTransfer.js.map
