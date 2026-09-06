"use strict";
var __decorate = this && this.__decorate || function (e, t, r, n)
{
    var a;
    o = arguments.length;
    i = o < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, r, n);
    else
        for (var g = e.length - 1; 0 <= g; g--)(a = e[g]) && (i = (o < 3 ? a(i) : 3 < o ? a(t, r, i) : a(t, r)) || i);
    return 3 < o && i && Object.defineProperty(t, r, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterTriggerComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../../Module/Abilities/FormationAttributeController");
Trigger_1 = require("./Trigger/Trigger");
TriggerType_1 = require("./Trigger/TriggerType");

function checkRoleAttr(e, t, r, n)
{
    var a = (e?.GetComponent(190))?.GetCurrentValue(r);
    return a ? 0 === t ? a < n ? 1 : 0 : 1 === t ? a === n ? 1 : 0 : 2 === t && n < a ? 1 : 0 : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 86, "被动获取不到属性", ["owner", e?.Id], ["attrId", r]), 0)
}
const builtinFunc = {
    GetTags: e =>
    {
        var t = [];
        for (const r of e.CheckGetComponent(225).TagContainer.GetAllExactTags() ?? []) t.push(GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(r));
        return t
    },
    GetAttributeByID(e, t)
    {
        return e.CheckGetComponent(190).GetCurrentValue(t)
    },
    HasInt: (e, t) => !(!t || 0 === t.length) && t.includes(e),
    MatchAnyInt: (e, t) => !(!e || !t || 0 === e.length || 0 === t.length) && e.some(e => t.includes(e)),
    MatchAllInt: (e, t) => !(!e || !t || 0 === e.length || 0 === t.length) && e.every(e => t.includes(e)),
    MatchAnyTag: (e, t) => e.CheckGetComponent(225).HasAnyTag(t.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))),
    MatchAllTags: (e, t) => e.CheckGetComponent(225).HasAllTag(t.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))),
    GetShieldValue: e => e.CheckGetComponent(83)?.ShieldTotal ?? 0,
    Distance: (e, t) =>
    {
        var r = ModelManager_1.ModelManager.CreatureModel;
        n = e?.GetComponent(0);
        a = t?.GetComponent(0);
        n = n?.IsRole() ? r.GetScenePlayerData(n.GetPlayerId())?.GetLocation() : e?.CheckGetComponent(3)?.ActorLocationProxy;
        e = a?.IsRole() ? r.GetScenePlayerData(a.GetPlayerId())?.GetLocation() : t?.CheckGetComponent(3)?.ActorLocationProxy;
        return n && e ? Vector_1.Vector.Dist(n, e) : 1 / 0
    },
    Distance2D: (e, t) =>
    {
        var r = ModelManager_1.ModelManager.CreatureModel;
        n = e?.GetComponent(0);
        a = t?.GetComponent(0);
        n = n?.IsRole() ? r.GetScenePlayerData(n.GetPlayerId())?.GetLocation() : e?.CheckGetComponent(3)?.ActorLocationProxy;
        e = a?.IsRole() ? r.GetScenePlayerData(a.GetPlayerId())?.GetLocation() : t?.CheckGetComponent(3)?.ActorLocationProxy;
        return n && e ? Vector_1.Vector.Dist2D(n, e) : 1 / 0
    },
    GetBattleScore: () => ModelManager_1.ModelManager.BattleScoreModel.GetCurScore(),
    GetBuffStack: (e, t) =>
    {
        var r = e.GetComponent(210);
        t = Number(t);
        return r ? (r.GetFormationBuffComp()?.GetFormationBuffTotalStackById(t) ?? 0) + (r.GetBuffTotalStackById(t) ?? 0) : e.CheckGetComponent(230)?.GetBuffTotalStackById(t) ?? 0
    },
    MatchAnyBattleFlags: (e, t) => !(!e || !t || 0 === e.length || 0 === t.length) && e.some(e => t.includes(e)),
    GetTagStackCount: (e, t) => e.GetComponent(225)?.GetTagCount(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t)) ?? 0,
    MatchAnyBuff: (e, t; r = !1) =>
    {
        const n = e?.GetComponent(230);
        return !(!n || !t || 0 === t.length) && t.some(e => n.HasBuff(e, r))
    },
    MatchAllBuff: (e, t; r = !1) =>
    {
        const n = e?.GetComponent(230);
        return !(!n || !t || 0 === t.length) && t.every(e => n.HasBuff(e, r))
    },
    GetMaxTagCountIndex: (e, t) =>
    {
        let r = 0;
        n = 0;
        const a = e.GetComponent(225);
        return a && t && 0 !== t.length && t.forEach((e, t) =>
        {
            e = a.GetTagCount(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e));
            e > n && (n = e; r = t)
        }), r
    },
    GetEntityCountCheckAttr: (e, t, r, n, a) =>
    {
        let o = 0;
        if (0 === t) return checkRoleAttr(e, n, r, a);
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities();
        g = e.GetComponent(0).GetPlayerId();
        for (const l of i) 1 === t && l.Entity?.GetComponent(0).GetPlayerId() !== g || (o += checkRoleAttr(l.Entity, n, r, a));
        return o
    },
    GetContainTagEntityCount: (e, t, r) =>
    {
        let n = 0;
        if (0 === t) return e.GetComponent(225)?.HasTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r)) ? 1 : 0;
        var a = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities();
        o = e.GetComponent(0).GetPlayerId();
        for (const i of a) 1 === t && i.Entity?.GetComponent(0).GetPlayerId() !== o || i.Entity?.GetComponent(225)?.HasTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r)) && n++;
        return n
    },
    GetArrayElement: (e, t) => 0 <= t && t < e.length ? e[t] : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 86, "被动获取数组元素异常index不合法", ["index", t], ["array", e]), 0),
    Max: (...e) => e && 0 !== e.length ? Math.max(...e.map(e => Number(e))) : 0,
    Min: (...e) => e && 0 !== e.length ? Math.min(...e.map(e => Number(e))) : 0
};
let triggerHandleCounter = 0;
CharacterTriggerComponent = class CharacterTriggerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.wkr = new Map;
        this.Bkr = new Map
    }
    get TriggerFormulaFunc()
    {
        return this.Bkr
    }
    OnInit()
    {
        return !0
    }
    OnStart()
    {
        for (const e of Object.keys(builtinFunc)) this.Bkr.set(e, builtinFunc[e]);
        return this.Bkr.set("GetSelfTeamAttributeByID"; e =>
        {
            return ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(this.Entity.Id,
            {
                ParamType: 1
            })?.IsMyRole() ?? !1 ? FormationAttributeController_1.FormationAttributeController.GetValue(e) : 0
        });
        this.Bkr.set("GetSelfTeamMaxAttributeByID"; e =>
        {
            return ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(this.Entity.Id,
            {
                ParamType: 1
            })?.IsMyRole() ?? !1 ? FormationAttributeController_1.FormationAttributeController.GetMax(e) : 0
        }), !0
    }
    OnClear()
    {
        this.Bkr.clear();
        for (const e of this.wkr.keys()) this.RemoveTrigger(e);
        return this.wkr.clear(), !0
    }
    AddTrigger(t, e, r)
    {
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 20, "添加Trigger失败，找不到对应配置", ["owner";
this.Entity.Id]), TriggerType_1.INVALID_TRIGGER_HANDLE;
        var n = TriggerType_1.ETriggerEvent[t.Type];
        n = Trigger_1.Trigger.GetClass(n);
        if (void 0 === n) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 20, "添加Trigger失败, 找不到对应的Trigger类型或客户端未作实现", ["owner";
this.Entity.Id], ["triggerType", t.Type]), TriggerType_1.INVALID_TRIGGER_HANDLE;
        var a = triggerHandleCounter++;
        try
        {
            var o = new n(t, a, this; this.Bkr, e, r);
            o.OnInitParams(t.Preset);
            this.wkr.set(a, o)
        }
        catch (e)
        {
            return e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 20, "创建Trigger实例失败", e, ["owner";
this.Entity.Id], ["triggerType", t.Type], ["formula", t.Formula], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 20, "创建Trigger实例失败", ["owner";
this.Entity.Id], ["triggerType", t.Type], ["formula", t.Formula], ["error", e]), TriggerType_1.INVALID_TRIGGER_HANDLE
        }
        return a
    }
    GetTrigger(e)
    {
        return this.wkr.get(e)
    }
    RemoveTrigger(e)
    {
        var t = this.wkr.get(e);
        t && (t.Destroy(); this.wkr.delete(e))
    }
    SetTriggerActive(e, t)
    {
        this.wkr.get(e)?.SetActive(t)
    }
};
CharacterTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(30)], CharacterTriggerComponent);
exports.CharacterTriggerComponent = CharacterTriggerComponent;
//# sourceMappingURL=CharacterTriggerComponent.js.map
