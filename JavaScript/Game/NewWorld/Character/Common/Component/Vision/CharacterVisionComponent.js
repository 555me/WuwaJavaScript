"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (r = (s < 3 ? n(r) : 3 < s ? n(e, i, r) : n(e, i)) ||
            r);
    return 3 < s && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterVisionComponent = exports.visionTriggerTag = void 0;
const SummonCfgById_1 = require("../../../../../../Core/Define/ConfigQuery/SummonCfgById"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    InputController_1 = require("../../../../../Input/InputController"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage"),
    PhantomUtil_1 = require("../../../../../Module/Phantom/PhantomUtil"),
    SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    BaseAbilityComponent_1 = require("../Abilities/BaseAbilityComponent"),
    GameplayAbilityVisionBossRush_1 = require("./GA/GameplayAbilityVisionBossRush"),
    GameplayAbilityVisionControl_1 = require("./GA/GameplayAbilityVisionControl"),
    GameplayAbilityVisionMorph_1 = require("./GA/GameplayAbilityVisionMorph"),
    GameplayAbilityVisionPresent_1 = require("./GA/GameplayAbilityVisionPresent"),
    GameplayAbilityVisionShow_1 = require("./GA/GameplayAbilityVisionShow"),
    GameplayAbilityVisionShowNew_1 = require("./GA/GameplayAbilityVisionShowNew"),
    GameplayAbilityVisionSummon_1 = require("./GA/GameplayAbilityVisionSummon"),
    visionTypes = (exports.visionTriggerTag = -579527112, {
        [0]: GameplayAbilityVisionSummon_1.GameplayAbilityVisionSummon,
        1: GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph,
        2: GameplayAbilityVisionShow_1.GameplayAbilityVisionShow,
        3: GameplayAbilityVisionControl_1.GameplayAbilityVisionControl,
        4: GameplayAbilityVisionPresent_1.GameplayAbilityVisionPresent,
        5: GameplayAbilityVisionBossRush_1.GameplayAbilityVisionBossRush,
        6: GameplayAbilityVisionShowNew_1.GameplayAbilityVisionShowNew
    });
let CharacterVisionComponent = class CharacterVisionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.VJm = void 0, this.b3p = void 0, this.aen = new Map, this.HJm = [], this.Bhh =
            void 0, this.YTc = void 0, this.cC = -1, this.bpr = t => {
                for (const e of this.aen.values()) e.TeleportStart();
                t && this.VJm?.forEach(t => {
                    t = t.Z5n, t = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1
                        .MathUtils.LongToNumber(t));
                    t?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t
                        .Entity, !1, "OnTeleportStart.SetVisionEnable")
                })
            }, this.Ilt = () => {
                this.VJm?.forEach(t => {
                    var e = t.r5n,
                        e = PhantomUtil_1.PhantomUtil.GetVisionData(e);
                    e && 4 === e.类型 && (e = t.Z5n, (t = ModelManager_1.ModelManager.CreatureModel
                                .GetEntity(MathUtils_1.MathUtils.LongToNumber(e)))
                            ?.Valid) && (e = t?.Entity?.GetComponent(0)) && SummonCfgById_1
                        .configSummonCfgById.GetConfig(e.SummonCfgId)
                        ?.InitVisiable && ControllerHolder_1.ControllerHolder.CreatureController
                        .SetEntityEnable(t.Entity, !0, "OnTeleportComplete.SetVisionEnable")
                })
            }, this.Nca = (t, e) => {
                var i = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon
                        .x3s.Proto_ESummonTypeConcomitantVision)
                    ?.Entity?.GetComponent(45);
                i?.Valid && (i.SkillTarget = t, i.SkillTargetSocket = e)
            }
    }
    OnStart() {
        var t = this.Entity.GetComponent(0)
            .ComponentDataMap.get("uys"),
            e = t?.uys?.CIs,
            t = t?.uys?.WOp,
            e = (this.VJm || (this.VJm = e ? [...e] : []), this.b3p || (this.b3p = t), this.jJm(), this.Entity
                .GetComponent(221));
        e && (this.YTc = e.ListenForTagAnyCountChanged(exports.visionTriggerTag, (t, e, i, o) => {
            o < t && SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1
                .EEventName.ActivateAbilityVision, i)
        }));
        for (const o of Object.keys(visionTypes)) {
            var i = Number(o);
            7 !== i && this.aen.set(i, visionTypes[i].Spawn(this))
        }
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.Fhh(),
            !0
    }
    OnEnd() {
        for (const t of this.aen.values()) t.Destroy();
        return this.YTc && this.YTc.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .TeleportStart, this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .TeleportComplete, this.Ilt), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
            EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.khh(), !0
    }
    OnTick(t) {
        for (const e of this.aen.values()) e.Tick(t)
    }
    SetVisionData(t) {
        this.VJm = [...t.CIs], this.b3p = t.WOp, this.jJm()
    }
    GetVisionLevel() {
        return (this.VJm?.[this.GetCurrentPosition()])
            ?.ATs ?? 0
    }
    GetVisionLevelByBuffId(t) {
        for (const e of this.VJm ?? [])
            if (0 < e.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillBuffIds(e.r5n)
                    .includes(t)) return e.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionLevelByDamageId(t) {
        for (const e of this.VJm ?? [])
            if (0 < e.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillSettleIds(e.r5n)
                    .includes(t)) return e.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionData(t) {
        if (this.HJm.includes(t)) return PhantomUtil_1.PhantomUtil.GetVisionData(t)
    }
    ActivateAbilityVision(t) {
        var e = this.aen.get(t)
            ?.ActivateAbility() ?? !1;
        return e && [0, 1, 4].includes(t) && (SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity,
            EventDefine_1.EEventName.ActivateAbilityVision, this.GetVisionId(0)), this.fmm(this
            .GetVisionId(0))), e
    }
    EndAbilityVision(t) {
        return this.aen.get(t)
            ?.EndAbility() ?? !1
    }
    GetVisionId(t) {
        return this.HJm[t ?? this.GetCurrentPosition()] || 0
    }
    GetVisionControlSkillId() {
        return this.b3p?.r5n ?? 0
    }
    HandlePress(t, e) {
        for (const i of this.aen.values())
            if (i.HandlePress(t, e)) return !0;
        return !1
    }
    SetCurrentPosition(t) {
        this.cC !== t && (this.cC = t, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
            .EEventName.EntityVisionPosChanged, t))
    }
    GetCurrentPosition() {
        return this.cC
    }
    GetVisionCreatureDataId() {
        return MathUtils_1.MathUtils.LongToNumber(this.VJm?.[this.GetCurrentPosition()]?.Z5n ?? 0)
    }
    jJm() {
        let e = void 0,
            i = -1;
        if (this.VJm) {
            for (let t = 0; t < this.VJm.length; t++) {
                var o = this.VJm[t];
                if (0 === o.c5n) {
                    e = o, i = t;
                    break
                }
            }
            this.HJm = this.VJm.map(t => t.r5n)
        } else this.HJm = [];
        e ? (this.SetCurrentPosition(i), this.Entity.GetComponent(224)
            ?.ModifyCdInfo(PhantomUtil_1.PhantomUtil.GetSkillGroupId(e.r5n), PhantomUtil_1.PhantomUtil
                .GetSkillCd(e.r5n))) : this.SetCurrentPosition(-1)
    }
    Fhh() {
        var t;
        this.Bhh = InputController_1.InputController.CreateInputLayer(3), this.Bhh && (t = ModelManager_1
            .ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh.Init(t),
            InputController_1.InputController.AddInputLayer(this.Entity.Id, this.Bhh))
    }
    khh() {
        this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh =
            void 0)
    }
    fmm(t) {
        var e = Protocol_1.Aki.Protocol.Ddm.create();
        e.Udm = t, CombatMessage_1.CombatNet.Send(18994, this.Entity, e)
    }
    static VisionTriggerNotify(t, e) {
        t && (e = MathUtils_1.MathUtils.LongToNumber(e.Udm), SceneTeamController_1.SceneTeamController
            .EmitEvent(t, EventDefine_1.EEventName.ActivateAbilityVision, e))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("Adm", !0)], CharacterVisionComponent, "VisionTriggerNotify", null),
    CharacterVisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(48)], CharacterVisionComponent),
    exports.CharacterVisionComponent = CharacterVisionComponent;
//# sourceMappingURL=CharacterVisionComponent.js.map
