"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ExtraEffectBuffTransfer = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Macro_1 = require("../../../../../../../Core/Preprocessor/Macro"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class ExtraEffectBuffTransfer extends ExtraEffectBase_1.BuffEffect {
        constructor() {
            super(...arguments), this.AbnormalDamageType = -1, this.BuffIds = [], this.RecordDuration = 0, this
                .EffectInternal = 0, this.BuffTransferRecords = [], this.KillRecord = void 0, this
                .NextExecutionTime = -1, this.RecordValidTime = -1, this.BuffStack = [], this.AbnormalMessageId =
                0n, this.OnDamageEvent = (e, t, s, i) => {
                    i.IsTargetKilled || this.HandleDamageOrKillEvent(e, t, s, i)
                }, this.OnKillEvent = (e, t, s, i) => {
                    this.HandleDamageOrKillEvent(e, t, s, i)
                }
        }
        InitParameters(e) {
            this.BuffIds = e.ExtraEffectParameters[0].split("#")
                .map(e => Number(e)), this.RecordDuration = Number(e.ExtraEffectParameters[1]) * CommonDefine_1
                .MILLIONSECOND_PER_SECOND, this.EffectInternal = Number(e.ExtraEffectParameters[2]) * CommonDefine_1
                .MILLIONSECOND_PER_SECOND, this.AbnormalMessageId = ModelManager_1.ModelManager.CombatMessageModel
                .GenMessageId(), this.AbnormalDamageType = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "AbnormalDamageType") ?? -1
        }
        OnCreated() {
            var e = this.OwnerEntity;
            e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharDamage, this
                .OnDamageEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName
                .CharDamage, this.OnDamageEvent), e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1
                .EEventName.CharKillTarget, this.OnKillEvent) && EventSystem_1.EventSystem.AddWithTarget(e,
                EventDefine_1.EEventName.CharKillTarget, this.OnKillEvent)
        }
        GetEffectiveMessageIds(e) {
            return e.SkillMessageId && e.BulletMessageId ? {
                SkillMessageId: e.SkillMessageId,
                BulletMessageId: e.BulletMessageId,
                IsAbnormalDamage: !1
            } : e.DamageType === this.AbnormalDamageType ? {
                SkillMessageId: this.AbnormalMessageId,
                BulletMessageId: this.AbnormalMessageId,
                IsAbnormalDamage: !0
            } : {
                SkillMessageId: void 0,
                BulletMessageId: void 0,
                IsAbnormalDamage: !1
            }
        }
        AddBuff(e, t) {
            var s = t.BuffStack;
            if (!t.TransferEntity.has(e.Entity.Id)) {
                for (var [i, r] of this.BuffIds.entries()) 0 < s[i] && e.AddIterativeBuff(r, this.Buff, s[i], !0,
                    "buff的82额外效果:Buff转移");
                t.TransferEntity.add(e.Entity.Id)
            }
        }
        GetBuffStack(e) {
            let t = !1;
            for (var [s, i] of this.BuffIds.entries()) {
                i = e.GetBuffTotalStackById(i);
                t = t || 0 < i, this.BuffStack[s] = i
            }
            return t
        }
        UpdateMaxBuffStack(e, t) {
            var s, i, r = t.BuffStack;
            let n = !1;
            for ([s, i] of this.BuffIds.entries()) {
                var a = e.GetBuffTotalStackById(i);
                a > r[s] && (r[s] = a, n = !0)
            }
            return n
        }
        HandleDamageOrKillEvent(e, t, s, i) {
            if (this.CheckAuthority()) {
                const {
                    SkillMessageId: a,
                    BulletMessageId: h,
                    IsAbnormalDamage: o
                } = this.GetEffectiveMessageIds(s);
                if (void 0 !== a && void 0 !== h) {
                    s = t.GetComponent(226);
                    if (s) {
                        var r = this.BuffTransferRecords.findIndex(e => e.RecordSkillMessageId === a),
                            n = this.BuffTransferRecords.findIndex(e => e.TargetSkillMessageId === a);
                        if (-1 !== n && n === this.BuffTransferRecords.length - 1) this.AddBuff(s, this
                            .BuffTransferRecords[n]);
                        else if (-1 === r && -1 === n) return !this.KillRecord || Time_1.Time.FlowTime > this
                            .RecordValidTime ? !(this.NextExecutionTime > Time_1.Time.FlowTime) && i
                            .IsTargetKilled && this.GetBuffStack(s) ? (this.KillRecord = {
                                BulletMessageId: h,
                                RecordSkillMessageId: a,
                                BuffStack: [...this.BuffStack],
                                TargetSkillMessageId: 0n,
                                TransferEntity: new Set,
                                IsAbnormalDamage: o,
                                VictimEntityId: t.Id
                            }, void(this.RecordValidTime = Time_1.Time.FlowTime + this.RecordDuration)) :
                            void 0 : void(this.KillRecord.RecordSkillMessageId === a && this.KillRecord
                                .BulletMessageId === h || o ? i.IsTargetKilled && (this.UpdateMaxBuffStack(s,
                                        this.KillRecord) && (this.RecordValidTime = Time_1.Time.FlowTime + this
                                        .RecordDuration), this.KillRecord.IsAbnormalDamage = this.KillRecord
                                    .IsAbnormalDamage || o) : this.KillRecord.VictimEntityId !== t.Id && (this
                                    .AddBuff(s, this.KillRecord), this.NextExecutionTime = Time_1.Time
                                    .FlowTime + this.EffectInternal, this.KillRecord.TargetSkillMessageId = a,
                                    this.BuffTransferRecords.push(this.KillRecord), this.KillRecord
                                    .IsAbnormalDamage && (this.AbnormalMessageId = ModelManager_1.ModelManager
                                        .CombatMessageModel.GenMessageId()), this.KillRecord = void 0, this
                                    .BuffTransferRecords.length > ExtraEffectBuffTransfer.MaxRecordCount) &&
                                this.BuffTransferRecords.shift())
                    }
                }
            }
        }
        OnRemoved(e) {
            var t = this.OwnerEntity;
            t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this
                .OnDamageEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                    .CharDamage, this.OnDamageEvent), t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1
                    .EEventName.CharKillTarget, this.OnKillEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t,
                    EventDefine_1.EEventName.CharKillTarget, this.OnKillEvent)
        }
        OnExecute() {}
    }(exports.ExtraEffectBuffTransfer = ExtraEffectBuffTransfer)
    .MaxRecordCount = 5;
//# sourceMappingURL=ExtraEffectBuffTransfer.js.map
