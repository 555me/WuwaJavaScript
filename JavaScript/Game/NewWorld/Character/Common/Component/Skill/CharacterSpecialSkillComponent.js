"use strict";
var __decorate = this && this.__decorate || function (i, l, e, a)
{
    var t;
    S = arguments.length;
    o = S < 3 ? l : null === a ? a = Object.getOwnPropertyDescriptor(l, e) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(i, l, e, a);
    else
        for (var n = i.length - 1; 0 <= n; n--)(t = i[n]) && (o = (S < 3 ? t(o) : 3 < S ? t(l, e, o) : t(l, e)) || o);
    return 3 < S && o && Object.defineProperty(l, e, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterSpecialSkillComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../../../Module/RoleUi/RoleDefine");
CombatLog_1 = require("../../../../../Utils/CombatLog");
CodeAbilityConfig_1 = require("./CodeAbility/CodeAbilityConfig");
CodeFunctionBase_1 = require("./SpecialSkill/CodeFunction/CodeFunctionBase");
SpecialSkillAimisi_1 = require("./SpecialSkill/SpecialSkillAimisi");
SpecialSkillAnimalFox_1 = require("./SpecialSkill/SpecialSkillAnimalFox");
SpecialSkillAogusita_1 = require("./SpecialSkill/SpecialSkillAogusita");
SpecialSkillBuling_1 = require("./SpecialSkill/SpecialSkillBuling");
SpecialSkillFeiXue_1 = require("./SpecialSkill/SpecialSkillFeiXue");
SpecialSkillFuLuoLuo_1 = require("./SpecialSkill/SpecialSkillFuLuoLuo");
SpecialSkillJiabeilina_1 = require("./SpecialSkill/SpecialSkillJiabeilina");
SpecialSkillKanteleila_1 = require("./SpecialSkill/SpecialSkillKanteleila");
SpecialSkillKatixiya_1 = require("./SpecialSkill/SpecialSkillKatixiya");
SpecialSkillLili_1 = require("./SpecialSkill/SpecialSkillLili");
SpecialSkillLinnai_1 = require("./SpecialSkill/SpecialSkillLinnai");
SpecialSkillLuPa_1 = require("./SpecialSkill/SpecialSkillLuPa");
SpecialSkillQingXiao_1 = require("./SpecialSkill/SpecialSkillQingXiao");
SpecialSkillRebecca_1 = require("./SpecialSkill/SpecialSkillRebecca");
SpecialSkillShachong_1 = require("./SpecialSkill/SpecialSkillShachong");
SpecialSkillXiaKong_1 = require("./SpecialSkill/SpecialSkillXiaKong");
SpecialSkillXigelika_1 = require("./SpecialSkill/SpecialSkillXigelika");
SpecialSkillXinyuehu_1 = require("./SpecialSkill/SpecialSkillXinyuehu");
SpecialSkillZheZhi_1 = require("./SpecialSkill/SpecialSkillZheZhi");
specialSkillTypes = new Map([[1412, SpecialSkillXigelika_1.SpecialSkillXigelika], [1105, SpecialSkillZheZhi_1.SpecialSkillZheZhi], [1607, SpecialSkillKanteleila_1.SpecialSkillKanteleila], [1407, SpecialSkillXiaKong_1.SpecialSkillXiaKong], [1207, SpecialSkillLuPa_1.SpecialSkillLuPa], [1409, SpecialSkillKatixiya_1.SpecialSkillKatixiya], [1608, SpecialSkillFuLuoLuo_1.SpecialSkillFuLuoLuo], [1306, SpecialSkillAogusita_1.SpecialSkillAogusita], [1208, SpecialSkillJiabeilina_1.SpecialSkillJiabeilina], [1509, SpecialSkillLinnai_1.SpecialSkillLinnai], [1307, SpecialSkillBuling_1.SpecialSkillBuling], [1210, SpecialSkillAimisi_1.SpecialSkillAimisi], [1108, SpecialSkillFeiXue_1.SpecialSkillFeiXue], [5051, SpecialSkillAnimalFox_1.SpecialSkillAnimalFox], [6717e5, SpecialSkillShachong_1.SpecialSkillShachong], [650000084, SpecialSkillShachong_1.SpecialSkillShachong], [1308, SpecialSkillRebecca_1.SpecialSkillRebecca], [1413, SpecialSkillQingXiao_1.SpecialSkillQingXiao], [1512, SpecialSkillLili_1.SpecialSkillLili], [1311, SpecialSkillXinyuehu_1.SpecialSkillXinyuehu]]);
let CharacterSpecialSkillComponent = class CharacterSpecialSkillComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.SpecialSkill = void 0;
        this.UqM = new Map;
        this.BqM = new Set;
        this.xqM = [];
        this.kqM = !1
    }
    OnStart()
    {
        var i = this.Entity.GetComponent(0);
        let l = i.GetPbDataId();
        if (i?.IsRole()) l && l > RoleDefine_1.ROBOT_DATA_MIN_ID && ConfigManager_1.ConfigManager.RoleConfig && ((e = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(l)) ? l = e.ParentId : CombatLog_1.CombatLog.Error("Skill"; this.Entity, "无法找到试用角色数据", ["pbDataId", l]));
        else if (i?.IsMonster())
        {
            if (i.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.lTs) return !0;
            i.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n && ((e = ModelManager_1.ModelManager.CreatureModel.GetEntityData(i.GetPbDataId())) ? (i = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.BlueprintType)) ? l = i.Id : CombatLog_1.CombatLog.Error("Skill"; this.Entity, "无法找到templateData", ["pbDataId", l]) : CombatLog_1.CombatLog.Error("Skill"; this.Entity, "无法找到entityData", ["pbDataId", l]))
        }
        var e = specialSkillTypes.get(l);
        return e && (this.SpecialSkill = e.Spawn(this); this.SpecialSkill.OnStart()), !0
    }
    OnActivate()
    {
        this.SpecialSkill?.OnActivate()
    }
    OnEnd()
    {
        this.SpecialSkill?.OnEnd();
        this.kqM = !0;
        for (const i of [...this.UqM.values()]) i.End("ComponentEnd");
        return 0 < this.UqM.size && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[CodeAbility]组件结束后仍残留未注销的 CodeAbility（生命周期Bug）", ["Count";
this.UqM.size]); this.UqM.clear()), !0
    }
    OnTick(i)
    {
        if (this.SpecialSkill?.OnTick(i), 0 !== this.UqM.size)
        {
            this.xqM.length = 0;
            for (const l of this.UqM.values()) this.xqM.push(l);
            for (const e of this.xqM) this.UqM.get(e.AbilityName) === e && e.Tick(i);
            this.xqM.length = 0
        }
    }
    OnEnable()
    {
        this.SpecialSkill?.OnEnable();
        for (const i of [...this.UqM.values()]) i.Enable()
    }
    OnDisable()
    {
        this.SpecialSkill?.OnDisable();
        for (const i of [...this.UqM.values()]) i.Disable("ComponentDisable")
    }
    static SetOptimizeEnable(i, l)
    {
        specialSkillTypes.get(i)?.SetOptimizeEnable(l)
    }
    ExecuteCodeFunction(i, l)
    {
        return this.SpecialSkill ? this.SpecialSkill.ExecuteCodeFunction(i, l) : (0, CodeFunctionBase_1.createCodeFunctionFailureResult)("实体未配置SpecialSkill")
    }
    BeginCodeAbility(i, l; e = -1)
    {
        return this.GqM(i, l, e)
    }
    EndCodeAbility(i, l)
    {
        i = this.UqM.get(i);
        i && i.End(l)
    }
    UnregisterCodeAbility(i)
    {
        this.UqM.get(i.AbilityName) === i && this.UqM.delete(i.AbilityName)
    }
    GqM(i, l, e)
    {
        if (this.kqM) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 18, "[CodeAbility]组件销毁中，拒绝创建 CodeAbility", ["abilityName", i]), !1;
        if (this.BqM.has(i)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[CodeAbility]同名 CodeAbility 正在 Begin，拒绝重入", ["abilityName", i]), !1;
        var a = (0; CodeAbilityConfig_1.GetCodeAbilityConstructor)(i);
        if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[CodeAbility]未注册的 CodeAbility, 请检查 CodeAbilityConfig.ts", ["abilityName", i]), !1;
        this.BqM.add(i), CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "BeginCodeAbility", ["abilityName", i]);
        try
        {
            var t;
            S = a.Spawn(this, i);
            return (S.SetSourceSkill(e), S.Init(l)) ? ((t = this.UqM.get(i)) && t.End("RepeatedBegin"), S.Begin() ? (this.UqM.set(i, S), !0) : (CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CodeAbility Begin失败", ["abilityName", i]), !1)) : (CombatLog_1.CombatLog.Debug("Skill"; this.Entity, "CodeAbility Init失败", ["abilityName", i]), !1)
        }
        finally
        {
            this.BqM.delete(i)
        }
    }
    DispatchCodeAnimNotify(i, l)
    {
        this.SpecialSkill?.DispatchCodeAnimNotify(i, l)
    }
    DispatchCodeAnimNotifyBegin(i, l, e, a)
    {
        this.SpecialSkill?.DispatchCodeAnimNotifyBegin(i, l, e, a)
    }
    DispatchCodeAnimNotifyTick(i, l, e, a)
    {
        this.SpecialSkill?.DispatchCodeAnimNotifyTick(i, l, e, a)
    }
    DispatchCodeAnimNotifyEnd(i, l, e)
    {
        this.SpecialSkill?.DispatchCodeAnimNotifyEnd(i, l, e)
    }
    OnCodeSkillBegin(i)
    {
        return this.SpecialSkill?.OnCodeSkillBegin(i) ?? !1
    }
    OnCodeSkillEnd(i)
    {
        this.SpecialSkill?.OnCodeSkillEnd(i)
    }
    OnCodeSkillInterrupt(i)
    {
        this.SpecialSkill?.OnCodeSkillInterrupt(i)
    }
};
CharacterSpecialSkillComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(296)], CharacterSpecialSkillComponent);
exports.CharacterSpecialSkillComponent = CharacterSpecialSkillComponent;
//# sourceMappingURL=CharacterSpecialSkillComponent.js.map
