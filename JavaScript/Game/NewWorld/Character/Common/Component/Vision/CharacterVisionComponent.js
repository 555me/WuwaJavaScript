"use strict";
var __decorate = this && this.__decorate || function(e, t, i, o) {
    var n, r = arguments.length,
        s = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(t, i, s) : n(t, i)) || s);
    return 3 < r && s && Object.defineProperty(t, i, s), s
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
        super(...arguments), this.VJm = void 0, this.aen = new Map, this.HJm = [], this.Bhh = void 0, this.YTc = void 0, this.cC = -1, this.bpr = e => {
            for (const t of this.aen.values()) t.TeleportStart();
            e && this.VJm?.forEach(e => {
                e = e.Z5n, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(e));
                e?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.Entity, !1, "OnTeleportStart.SetVisionEnable")
            })
        }, this.Ilt = () => {
            this.VJm?.forEach(e => {
                var t = e.r5n,
                    t = PhantomUtil_1.PhantomUtil.GetVisionData(t);
                t && 4 === t.类型 && (t = e.Z5n, (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(t)))?.Valid) && (t = e?.Entity?.GetComponent(0)) && SummonCfgById_1.configSummonCfgById.GetConfig(t.SummonCfgId)?.InitVisiable && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.Entity, !0, "OnTeleportComplete.SetVisionEnable")
            })
        }, this.Nca = (e, t) => {
            var i = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity?.GetComponent(43);
            i?.Valid && (i.SkillTarget = e, i.SkillTargetSocket = t)
        }
    }
    OnStart() {
        var e = this.Entity.GetComponent(0).ComponentDataMap.get("uys")?.uys?.CIs,
            e = (this.VJm || (this.VJm = e ? [...e] : []), this.jJm(), this.Entity.GetComponent(217));
        e && (this.YTc = e.ListenForTagAnyCountChanged(exports.visionTriggerTag, (e, t, i, o) => {
            o < e && SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision, i)
        }));
        for (const i of Object.keys(visionTypes)) {
            var t = Number(i);
            7 !== t && this.aen.set(t, visionTypes[t].Spawn(this))
        }
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.Fhh(), !0
    }
    OnEnd() {
        for (const e of this.aen.values()) e.Destroy();
        return this.YTc && this.YTc.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.khh(), !0
    }
    OnTick(e) {
        for (const t of this.aen.values()) t.Tick(e)
    }
    SetVisionData(e) {
        this.VJm = [...e.CIs], this.jJm()
    }
    GetVisionLevel() {
        return (this.VJm?.[this.GetCurrentPosition()])?.ATs ?? 0
    }
    GetVisionLevelByBuffId(e) {
        for (const t of this.VJm ?? [])
            if (0 < t.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillBuffIds(t.r5n).includes(e)) return t.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionLevelByDamageId(e) {
        for (const t of this.VJm ?? [])
            if (0 < t.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillSettleIds(t.r5n).includes(e)) return t.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionData(e) {
        if (this.HJm.includes(e)) return PhantomUtil_1.PhantomUtil.GetVisionData(e)
    }
    ActivateAbilityVision(e) {
        var t = this.aen.get(e)?.ActivateAbility() ?? !1;
        return t && [0, 1, 4].includes(e) && (SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision, this.GetVisionId(0)), this.fmm(this.GetVisionId(0))), t
    }
    EndAbilityVision(e) {
        return this.aen.get(e)?.EndAbility() ?? !1
    }
    GetVisionId(e) {
        return this.HJm[e ?? this.GetCurrentPosition()] || 0
    }
    HandlePress(e, t) {
        for (const i of this.aen.values())
            if (i.HandlePress(e, t)) return !0;
        return !1
    }
    SetCurrentPosition(e) {
        this.cC !== e && (this.cC = e, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.EntityVisionPosChanged, e))
    }
    GetCurrentPosition() {
        return this.cC
    }
    GetVisionCreatureDataId() {
        return MathUtils_1.MathUtils.LongToNumber(this.VJm?.[this.GetCurrentPosition()]?.Z5n ?? 0)
    }
    jJm() {
        let t = void 0,
            i = -1;
        if (this.VJm) {
            for (let e = 0; e < this.VJm.length; e++) {
                var o = this.VJm[e];
                if (0 === o.c5n) {
                    t = o, i = e;
                    break
                }
            }
            this.HJm = this.VJm.map(e => e.r5n)
        } else this.HJm = [];
        t ? (this.SetCurrentPosition(i), this.Entity.GetComponent(220)?.ModifyCdInfo(PhantomUtil_1.PhantomUtil.GetSkillGroupId(t.r5n), PhantomUtil_1.PhantomUtil.GetSkillCd(t.r5n))) : this.SetCurrentPosition(-1)
    }
    Fhh() {
        var e;
        this.Bhh = InputController_1.InputController.CreateInputLayer(3), this.Bhh && (e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh.Init(e), InputController_1.InputController.AddInputLayer(this.Entity.Id, this.Bhh))
    }
    khh() {
        this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh = void 0)
    }
    fmm(e) {
        var t = Protocol_1.Aki.Protocol.Ddm.create();
        t.Udm = e, CombatMessage_1.CombatNet.Send(19848, this.Entity, t)
    }
    static VisionTriggerNotify(e, t) {
        e && (t = MathUtils_1.MathUtils.LongToNumber(t.Udm), SceneTeamController_1.SceneTeamController.EmitEvent(e, EventDefine_1.EEventName.ActivateAbilityVision, t))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("Adm", !0)], CharacterVisionComponent, "VisionTriggerNotify", null), CharacterVisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(46)], CharacterVisionComponent), exports.CharacterVisionComponent = CharacterVisionComponent;
//# sourceMappingURL=CharacterVisionComponent.js.map