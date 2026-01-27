"use strict";
var __decorate = this && this.__decorate || function(e, i, t, o) {
    var n, r = arguments.length,
        s = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, i, t, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(i, t, s) : n(i, t)) || s);
    return 3 < r && s && Object.defineProperty(i, t, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterVisionComponent = void 0;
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
    visionTriggerTag = -579527112,
    visionTypes = {
        [0]: GameplayAbilityVisionSummon_1.GameplayAbilityVisionSummon,
        1: GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph,
        2: GameplayAbilityVisionShow_1.GameplayAbilityVisionShow,
        3: GameplayAbilityVisionControl_1.GameplayAbilityVisionControl,
        4: GameplayAbilityVisionPresent_1.GameplayAbilityVisionPresent,
        5: GameplayAbilityVisionBossRush_1.GameplayAbilityVisionBossRush,
        6: GameplayAbilityVisionShowNew_1.GameplayAbilityVisionShowNew
    };
let CharacterVisionComponent = class CharacterVisionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.yYm = void 0, this.aen = new Map, this.SYm = [], this.Bhh = void 0, this.YTc = void 0, this.cC = 0, this.bpr = e => {
            for (const i of this.aen.values()) i.TeleportStart();
            e && this.yYm?.forEach(e => {
                e = e.Z5n, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(e));
                e?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.Entity, !1, "OnTeleportStart.SetVisionEnable")
            })
        }, this.Ilt = () => {
            this.yYm?.forEach(e => {
                var i = e.r5n,
                    i = PhantomUtil_1.PhantomUtil.GetVisionData(i);
                i && 4 === i.类型 && (i = e.Z5n, (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(i)))?.Valid) && (i = e?.Entity?.GetComponent(0)) && SummonCfgById_1.configSummonCfgById.GetConfig(i.SummonCfgId)?.InitVisiable && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e.Entity, !0, "OnTeleportComplete.SetVisionEnable")
            })
        }, this.Nca = (e, i) => {
            var t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity?.GetComponent(41);
            t?.Valid && (t.SkillTarget = e, t.SkillTargetSocket = i)
        }
    }
    OnStart() {
        var e = this.Entity.GetComponent(0).ComponentDataMap.get("uys")?.uys?.CIs,
            e = (this.yYm || (this.yYm = e ? [...e] : []), this.MYm(), this.Entity.GetComponent(215));
        e && (this.YTc = e.ListenForTagAnyCountChanged(visionTriggerTag, (e, i, t, o) => {
            o < e && SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision, t)
        }));
        for (const t of Object.keys(visionTypes)) {
            var i = Number(t);
            7 !== i && this.aen.set(i, visionTypes[i].Spawn(this))
        }
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.Fhh(), !0
    }
    OnEnd() {
        for (const e of this.aen.values()) e.Destroy();
        return this.YTc && this.YTc.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged, this.Nca), this.khh(), !0
    }
    OnTick(e) {
        for (const i of this.aen.values()) i.Tick(e)
    }
    SetVisionData(e) {
        this.yYm = [...e.CIs], this.MYm()
    }
    GetVisionLevel() {
        return this.yYm[this.GetCurrentPosition()].ATs
    }
    GetVisionLevelByBuffId(e) {
        for (const i of this.yYm)
            if (0 < i.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillBuffIds(i.r5n).includes(e)) return i.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionLevelByDamageId(e) {
        for (const i of this.yYm)
            if (0 < i.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillSettleIds(i.r5n).includes(e)) return i.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionData(e) {
        if (this.SYm.includes(e)) return PhantomUtil_1.PhantomUtil.GetVisionData(e)
    }
    ActivateAbilityVision(e) {
        var i = this.aen.get(e)?.ActivateAbility() ?? !1;
        return i && [0, 1, 4].includes(e) && (SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision, this.GetVisionId(0)), this.fmm(this.GetVisionId(0))), i
    }
    EndAbilityVision(e) {
        return this.aen.get(e)?.EndAbility() ?? !1
    }
    GetVisionId(e) {
        return this.SYm[e ?? this.GetCurrentPosition()] || 0
    }
    HandlePress(e, i) {
        for (const t of this.aen.values())
            if (t.HandlePress(e, i)) return !0;
        return !1
    }
    SetCurrentPosition(e) {
        this.cC !== e && (this.cC = e, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.EntityVisionPosChanged, e))
    }
    GetCurrentPosition() {
        return this.cC
    }
    GetVisionCreatureDataId() {
        return MathUtils_1.MathUtils.LongToNumber(this.yYm[this.GetCurrentPosition()].Z5n)
    }
    MYm() {
        let e = void 0;
        for (const i of this.yYm ?? [])
            if (0 === i.c5n) {
                e = i;
                break
            } this.SYm = this.yYm?.map(e => e.r5n) ?? [], e ? (this.SetCurrentPosition(0), this.Entity.GetComponent(218)?.ModifyCdInfo(PhantomUtil_1.PhantomUtil.GetSkillGroupId(e.r5n), PhantomUtil_1.PhantomUtil.GetSkillCd(e.r5n))) : this.SetCurrentPosition(-1)
    }
    Fhh() {
        var e;
        this.Bhh = InputController_1.InputController.CreateInputLayer(3), this.Bhh && (e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh.Init(e), InputController_1.InputController.AddInputLayer(this.Entity.Id, this.Bhh))
    }
    khh() {
        this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh = void 0)
    }
    fmm(e) {
        var i = Protocol_1.Aki.Protocol.Ddm.create();
        i.Udm = e, CombatMessage_1.CombatNet.Send(18994, this.Entity, i)
    }
    static VisionTriggerNotify(e, i) {
        e && (i = MathUtils_1.MathUtils.LongToNumber(i.Udm), SceneTeamController_1.SceneTeamController.EmitEvent(e, EventDefine_1.EEventName.ActivateAbilityVision, i))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("Adm", !0)], CharacterVisionComponent, "VisionTriggerNotify", null), CharacterVisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(44)], CharacterVisionComponent), exports.CharacterVisionComponent = CharacterVisionComponent;
//# sourceMappingURL=CharacterVisionComponent.js.map