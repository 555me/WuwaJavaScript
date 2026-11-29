"use strict";
var __decorate = this && this.__decorate || function (i, t, e, o)
{
    var n;
    s = arguments.length;
    r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(i, t, e, o);
    else
        for (var a = i.length - 1; 0 <= a; a--)(n = i[a]) && (r = (s < 3 ? n(r) : 3 < s ? n(t, e, r) : n(t, e)) || r);
    return 3 < s && r && Object.defineProperty(t, e, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterVisionComponent = exports.visionTriggerTag = void 0;
const SummonCfgById_1 = require("../../../../../../Core/Define/ConfigQuery/SummonCfgById");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
InputController_1 = require("../../../../../Input/InputController");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
PhantomUtil_1 = require("../../../../../Module/Phantom/PhantomUtil");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
BaseAbilityComponent_1 = require("../Abilities/BaseAbilityComponent");
GameplayAbilityVisionBossRush_1 = require("./GA/GameplayAbilityVisionBossRush");
GameplayAbilityVisionControl_1 = require("./GA/GameplayAbilityVisionControl");
GameplayAbilityVisionMorph_1 = require("./GA/GameplayAbilityVisionMorph");
GameplayAbilityVisionPresent_1 = require("./GA/GameplayAbilityVisionPresent");
GameplayAbilityVisionShow_1 = require("./GA/GameplayAbilityVisionShow");
GameplayAbilityVisionShowNew_1 = require("./GA/GameplayAbilityVisionShowNew");
GameplayAbilityVisionSummon_1 = require("./GA/GameplayAbilityVisionSummon");
visionTypes = (exports.visionTriggerTag = -579527112,
{
    [0]: GameplayAbilityVisionSummon_1.GameplayAbilityVisionSummon,
    1: GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph,
    2: GameplayAbilityVisionShow_1.GameplayAbilityVisionShow,
    3: GameplayAbilityVisionControl_1.GameplayAbilityVisionControl,
    4: GameplayAbilityVisionPresent_1.GameplayAbilityVisionPresent,
    5: GameplayAbilityVisionBossRush_1.GameplayAbilityVisionBossRush,
    6: GameplayAbilityVisionShowNew_1.GameplayAbilityVisionShowNew,
    7: GameplayAbilityVisionShowNew_1.GameplayAbilityVisionShowNew
});
let CharacterVisionComponent = class CharacterVisionComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.VJm = void 0;
        this.D3p = void 0;
        this.aen = new Map;
        this.HJm = [];
        this.Bhh = void 0;
        this.YTc = void 0;
        this.cC = -1;
        this.bpr = i =>
        {
            for (const t of this.aen.values()) t.TeleportStart();
            i && this.VJm?.forEach(i =>
            {
                i = i.Z5n;
                i = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(i));
                i?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !1, "OnTeleportStart.SetVisionEnable")
            })
        };
        this.Ilt = () =>
        {
            this.VJm?.forEach(i =>
            {
                var t = i.r5n;
                t = PhantomUtil_1.PhantomUtil.GetVisionData(t);
                t && 4 === t.类型 && (t = i.Z5n, (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(t)))?.Valid) && (t = i?.Entity?.GetComponent(0)) && SummonCfgById_1.configSummonCfgById.GetConfig(t.SummonCfgId)?.InitVisiable && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !0, "OnTeleportComplete.SetVisionEnable")
            })
        };
        this.Nca = (i, t) =>
        {
            var e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision)?.Entity?.GetComponent(46);
            e?.Valid && (e.SkillTarget = i; e.SkillTargetSocket = t)
        }
    }
    OnStart()
    {
        var i = this.Entity.GetComponent(0).ComponentDataMap.get("uys");
        t = i?.uys?.CIs;
        i = i?.uys?.WOp;
        t = (this.VJm || (this.VJm = t ? [...t] : []); this.D3p || (this.D3p = i); this.jJm(); this.Entity.GetComponent(229));
        t && (this.YTc = t.ListenForTagAnyCountChanged(exports.visionTriggerTag, (i, t, e, o) =>
        {
            o < i && SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision, e)
        }));
        for (const o of Object.keys(visionTypes))
        {
            var e = Number(o);
            8 !== e && this.aen.set(e, visionTypes[e].Spawn(this))
        }
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged; this.Nca);
        this.Fhh(), !0
    }
    OnEnd()
    {
        for (const i of this.aen.values()) i.Destroy();
        return this.YTc && this.YTc.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharSkillTargetChanged; this.Nca);
        this.khh(), !0
    }
    OnTick(i)
    {
        for (const t of this.aen.values()) t.Tick(i)
    }
    SetVisionData(i)
    {
        this.VJm = [...i.CIs];
        this.D3p = i.WOp;
        this.jJm()
    }
    GetVisionLevel()
    {
        return (this.VJm?.[this.GetCurrentPosition()])?.ATs ?? 0
    }
    GetVisionLevelByBuffId(i)
    {
        for (const t of this.VJm ?? [])
            if (0 < t.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillBuffIds(t.r5n).includes(i)) return t.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionLevelByDamageId(i)
    {
        for (const t of this.VJm ?? [])
            if (0 < t.ATs)
                if (PhantomUtil_1.PhantomUtil.GetSkillSettleIds(t.r5n).includes(i)) return t.ATs;
        return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
    }
    GetVisionData(i)
    {
        if (this.HJm.includes(i)) return PhantomUtil_1.PhantomUtil.GetVisionData(i)
    }
    ActivateAbilityVision(i)
    {
        var t = this.aen.get(i);
        t = (t instanceof GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph && this.fYy(t), t?.ActivateAbility() ?? !1);
        return t && [0, 1, 4].includes(i) && (SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity, EventDefine_1.EEventName.ActivateAbilityVision; this.GetVisionId(0)); this.fmm(this.GetVisionId(0))), t
    }
    EndAbilityVision(i)
    {
        return this.aen.get(i)?.EndAbility() ?? !1
    }
    GetVisionId(i)
    {
        return this.HJm[i ?? this.GetCurrentPosition()] || 0
    }
    GetVisionControlSkillId()
    {
        return this.D3p?.r5n ?? 0
    }
    HandlePress(i, t)
    {
        for (const e of this.aen.values())
            if (e.HandlePress(i, t)) return !0;
        return !1
    }
    SetCurrentPosition(i)
    {
        CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "设置当前生效的幻象位置", ["pos", i]);
        this.cC !== i && (this.cC = i, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.EntityVisionPosChanged, i))
    }
    GetCurrentPosition()
    {
        return this.cC
    }
    GetVisionCreatureDataId()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.VJm?.[this.GetCurrentPosition()]?.Z5n ?? 0)
    }
    jJm()
    {
        let t = void 0;
        e = -1;
        if (this.VJm)
        {
            for (let i = 0; i < this.VJm.length; i++)
            {
                var o = this.VJm[i];
                if (0 === o.c5n)
                {
                    t = o;
                    e = i;
                    break
                }
            }
            this.HJm = this.VJm.map(i => i.r5n)
        }
        else this.HJm = [];
        t ? (this.SetCurrentPosition(e); this.Entity.GetComponent(232)?.ModifyCdInfo(PhantomUtil_1.PhantomUtil.GetSkillGroupId(t.r5n), PhantomUtil_1.PhantomUtil.GetSkillCd(t.r5n))) : this.SetCurrentPosition(-1)
    }
    Fhh()
    {
        var i;
        this.Bhh = InputController_1.InputController.CreateInputLayer(3);
        this.Bhh && (i = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh.Init(i), InputController_1.InputController.AddInputLayer(this.Entity.Id; this.Bhh))
    }
    khh()
    {
        this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh); this.Bhh.Clear(); this.Bhh = void 0)
    }
    InitAbilityVision(i)
    {
        var t;
        this.aen.has(i) || (t = visionTypes[i]) && this.aen.set(i, t.Spawn(this))
    }
    fYy(i)
    {
        for (const t of this.aen.values()) t !== i && t instanceof GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph && t.IsMorphActivating && (t.CanInterruptMorph() || i.CanInterruptMorph()) && t.InterruptMorph()
    }
    fmm(i)
    {
        var t = Protocol_1.Aki.Protocol.Ddm.create();
        t.Udm = i, CombatMessage_1.CombatNet.Send(15171; this.Entity, t)
    }
    static VisionTriggerNotify(i, t)
    {
        i && (t = MathUtils_1.MathUtils.LongToNumber(t.Udm), SceneTeamController_1.SceneTeamController.EmitEvent(i, EventDefine_1.EEventName.ActivateAbilityVision, t))
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("Adm", !0)], CharacterVisionComponent, "VisionTriggerNotify", null);
CharacterVisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(49)], CharacterVisionComponent);
exports.CharacterVisionComponent = CharacterVisionComponent;
//# sourceMappingURL=CharacterVisionComponent.js.map
