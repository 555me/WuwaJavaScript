"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var r, n = arguments.length,
        s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (s = (n < 3 ? r(s) : 3 < n ? r(e, i, s) : r(e, i)) ||
            s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterFollowComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    SummonCfgById_1 = require("../../../../../Core/Define/ConfigQuery/SummonCfgById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../Module/Phantom/PhantomUtil");
var EProtoSummonType = Protocol_1.Aki.Protocol.Summon.x3s;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    Skill_1 = require("./Skill/Skill");
let CharacterFollowComponent = class CharacterFollowComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.u1t = void 0, this.oRe = void 0, this.ActorComp = void 0, this.cBe = void 0,
            this.XCg = [], this.YCg = 0, this.PJl = !1, this.CurrentConcomitantInherit = void 0, this.ipm = (t,
                e) => {
                this.UYC(e)
            }, this.DYC = (t, e) => {
                this.UYC(e, t)
            }, this.ConcomitantInheritMap = new Map
    }
    get AttributeSharerIds() {
        return this.XCg
    }
    OnStart() {
        return this.u1t = this.Entity.GetComponent(0), this.oRe = this.Entity.GetComponent(191), this
            .ActorComp = this.Entity.GetComponent(3), this.cBe = this.Entity.GetComponent(44), !0
    }
    OnActivate() {
        return this.fJs(), !0
    }
    OnEnd() {
        return this.RemoveFromAttributeHolder(), !0
    }
    zCg(t) {
        this.YCg = t, 0 !== this.YCg && (t = EntitySystem_1.EntitySystem.Get(this.YCg)
                ?.GetComponent(105)) && this.Entity.GetComponent(45)
            ?.ResetRoleGrowComponent(t)
    }
    GetRoleActor() {
        var t = EntitySystem_1.EntitySystem.Get(this.YCg);
        if (t?.Valid) return t.GetComponent(1)
            .Owner
    }
    GetAttributeSharerActors() {
        var t = this.XCg,
            e = UE.NewArray(UE.Actor);
        if (t)
            for (const o of t) {
                var i = EntitySystem_1.EntitySystem.Get(o);
                i?.Valid && (i = i.GetComponent(1)
                    .Owner) && e.Add(i)
            }
        return e
    }
    SetAttributeSharerId(t) {
        -1 !== this.XCg.indexOf(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 22,
            "Add the Same Summon Id:", ["id", t]) : this.XCg.push(t)
    }
    RemoveFromAttributeHolder() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.u1t.GetSummonerId());
        t?.Valid && t.Entity.GetComponent(63)
            ?.JCg(this.Entity.Id)
    }
    GetAttributeHolder() {
        if (0 !== this.YCg) {
            var t = EntitySystem_1.EntitySystem.Get(this.YCg);
            if (t?.Valid) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "FollowComp role is inValid", ["Id", this
                .YCg
            ], ["SelfId", this.u1t?.GetPbDataId()])
        }
    }
    GetAttributeHolderExceptVisionSummon() {
        if (!this.PJl) return this.GetAttributeHolder()
    }
    Reset(t = 0) {
        this.JCg(t), this.YCg = 0
    }
    GetToRoleDistance() {
        var t;
        return this.YCg && (t = EntitySystem_1.EntitySystem.Get(this.YCg)) && this.Entity && this.Entity
            .GetComponent(1) && t.GetComponent(1) ? UE.VectorDouble.Dist(this.Entity.GetComponent(1)
                .ActorLocation, t.GetComponent(1)
                .ActorLocation) : -1
    }
    fJs() {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.u1t.GetSummonerId());
        if (t?.Valid) {
            this.u1t.SummonType === EProtoSummonType.Proto_ESummonTypeConcomitantVision ? ((e = this.u1t
                    .GetVisionComponent()) && (e = PhantomUtil_1.PhantomUtil.GetVisionData(e.VisionId)) && (
                    this.PJl = 0 === e.类型), this.SetRelationship(t)) : this.u1t.SummonType === EProtoSummonType
                .Proto_ESummonTypeConcomitantCustom && this.u1t.SummonCfgId && SummonCfgById_1
                .configSummonCfgById.GetConfig(this.u1t.SummonCfgId)
                ?.ShareDamage && this.SetRelationship(t);
            var e, i = this.Entity.GetComponent(221);
            if (i) switch (i.RemoveTag(-1615796724), this.u1t?.SummonType) {
                case EProtoSummonType.Proto_ESummonTypeConcomitantVision:
                    i.AddTag(-1885259054);
                    break;
                case EProtoSummonType.Proto_ESummonTypeConcomitantCustom:
                    i.AddTag(231190961);
                    break;
                case EProtoSummonType.Proto_ESummonTypeConcomitantPhantomRole:
                    i.AddTag(-260700306);
                    break;
                default:
                    EProtoSummonType.Proto_ESummonTypeDefault;
                    i.AddTag(1450201850)
            }
        }
    }
    JCg(t) {
        0 !== t ? -1 !== (t = this.XCg.indexOf(t)) && this.XCg.splice(t, 1) : this.XCg = []
    }
    SetRelationship(t) {
        this.zCg(t.Id), t.Entity.GetComponent(63)
            .SetAttributeSharerId(this.Entity.Id), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1
                .EEventName.OnCharacterSetMaster, t.Id)
    }
    ListenConcomitantInherit(t) {
        this.CurrentConcomitantInherit = t, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
            .EEventName.CharInterruptSkill, this.ipm), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
            EventDefine_1.EEventName.CharBeforeInterruptWithTarget, this.DYC)
    }
    RemoveListenConcomitantInherit() {
        this.CurrentConcomitantInherit = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.CharInterruptSkill, this.ipm), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeInterruptWithTarget, this.DYC)
    }
    UYC(t, e) {
        if (this.CurrentConcomitantInherit && this.ActorComp?.IsAutonomousProxy) {
            var i = this.Entity?.GetComponent(44);
            if (i) {
                var o = i.CurrentSkill;
                if (o?.SkillId === t) {
                    switch (i.GetSkill(t)
                        .EndSkillInfo.Reason) {
                        case Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_BeginOtherSkill:
                            if (!e) return;
                            if (!this.CurrentConcomitantInherit.SkillInterrupt) return;
                            if (0 < this.CurrentConcomitantInherit.NewSkillIds.length && !this
                                .CurrentConcomitantInherit.NewSkillIds.includes(e)) return;
                            break;
                        case Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_BeHit:
                            if (this.CurrentConcomitantInherit.HitInterrupt) break;
                            return;
                        default:
                            if (!this.CurrentConcomitantInherit.OtherInterrupt) return
                    }
                    this.CurrentConcomitantInherit.SkillId = t, this.StartConcomitantInherit(this
                        .CurrentConcomitantInherit)
                }
            }
        }
    }
    StartConcomitantInherit(i) {
        const o = this.oRe.MontageGetPosition();
        var t, e = this.cBe?.GetPlayingMontageIndex(i.SkillId) ?? Skill_1.MONTAGE_INVALID_INDEX;
        CombatLog_1.CombatLog.Info("Skill", this.Entity, "[伴生物继承本体技能表现]开始");
        const r = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s
            .Proto_ESummonTypeConcomitantCustom, i.SummonIndex);
        r?.Valid ? (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r.Entity, !0,
                "ConcomitantInherit", !0), r.Entity.GetComponent(3)
            ?.SetActorLocationAndRotation(this.ActorComp.ActorLocation, this.ActorComp.ActorRotation,
                "ConcomitantInherit"), 0 < i.StartCue && r.Entity.GetComponent(242)
            ?.AddCue(i.StartCue, {
                Instant: !0,
                Sync: !0
            }), 0 < i.BuffId && r.Entity.GetComponent(188)
            ?.AddBuff(i.BuffId, {
                InstigatorId: this.u1t.GetCreatureDataId(),
                PreMessageId: i.PreMessage,
                Reason: "伴生物继承本体技能表现添加"
            }), t = r.Entity.GetComponent(44), this.ConcomitantInheritMap.set(i.SummonIndex, i), t
            ?.BeginSkillAsync(i.SkillId, {
                MontageIndex: e > Skill_1.MONTAGE_INVALID_INDEX ? e : void 0,
                Target: this.cBe?.SkillTarget?.Entity,
                Reason: "ConcomitantInherit"
            })
            .then(t => {
                if (t) {
                    var e = r.Entity.GetComponent(191);
                    switch (e?.MainAnimInstance?.ForceSetCurrentMontageBlendTime(0), e
                        ?.MontageSetPosition(o), i.ConcomitantDurationType) {
                        case 2:
                            i.TimerHandle = TimerSystem_1.TimerSystem.Delay(() => {
                                this.EndConcomitantInherit(i.SummonIndex)
                            }, i.Duration);
                            break;
                        case 1:
                            i.CurrentMontage = e?.MainAnimInstance?.GetCurrentActiveMontage(), i
                                .OnMontageEnded = (t, e) => {
                                    t === i.CurrentMontage && this.EndConcomitantInherit(i.SummonIndex)
                                }, (i.SummonAnimComp = e)
                                ?.MainAnimInstance?.OnMontageEnded.Add(i.OnMontageEnded)
                    }
                }
            })) : CombatLog_1.CombatLog.Warn("Skill", this.Entity, "[伴生物继承本体技能表现]伴生物不存在", ["SummonIndex", i
            .SummonIndex
        ])
    }
    EndConcomitantInherit(t) {
        CombatLog_1.CombatLog.Info("Skill", this.Entity, "[伴生物继承本体技能表现]结束");
        var e, i = this.ConcomitantInheritMap.get(t);
        i && (this.ConcomitantInheritMap.delete(t), i.TimerHandle?.Remove(), i.OnMontageEnded && i
            .SummonAnimComp && (i.SummonAnimComp.MainAnimInstance?.OnMontageEnded.Remove(i.OnMontageEnded),
                i.OnMontageEnded = void 0), (e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity,
                Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, t))
            ?.Valid ? (0 < i.EndCue && e.Entity.GetComponent(242)
                ?.AddCue(i.EndCue, {
                    Instant: !0,
                    Sync: !0
                }), 0 < i.BuffId && e.Entity.GetComponent(188)
                ?.RemoveBuff(i.BuffId, -1, "伴生物继承本体技能表现"), ControllerHolder_1.ControllerHolder
                .CreatureController.SetEntityEnable(e.Entity, !1, "ConcomitantInherit", !0)) : CombatLog_1
            .CombatLog.Warn("Skill", this.Entity, "[伴生物继承本体技能表现]伴生物不存在", ["SummonIndex", t]))
    }
};
CharacterFollowComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(63)], CharacterFollowComponent),
    exports.CharacterFollowComponent = CharacterFollowComponent;
//# sourceMappingURL=CharacterFollowComponent.js.map
