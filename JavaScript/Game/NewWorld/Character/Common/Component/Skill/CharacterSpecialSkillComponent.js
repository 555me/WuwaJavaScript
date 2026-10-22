"use strict";
var __decorate = this && this.__decorate || function (i, l, e, a)
{
    var S;
    c = arguments.length;
    t = c < 3 ? l : null === a ? a = Object.getOwnPropertyDescriptor(l, e) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) t = Reflect.decorate(i, l, e, a);
    else
        for (var n = i.length - 1; 0 <= n; n--)(S = i[n]) && (t = (c < 3 ? S(t) : 3 < c ? S(l, e, t) : S(l, e)) || t);
    return 3 < c && t && Object.defineProperty(l, e, t), t
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterSpecialSkillComponent = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../../../Module/RoleUi/RoleDefine");
CombatLog_1 = require("../../../../../Utils/CombatLog");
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
        this.SpecialSkill = void 0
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
        return this.SpecialSkill?.OnEnd(), !0
    }
    OnTick(i)
    {
        this.SpecialSkill?.OnTick(i)
    }
    OnEnable()
    {
        this.SpecialSkill?.OnEnable()
    }
    OnDisable()
    {
        this.SpecialSkill?.OnDisable()
    }
    static SetOptimizeEnable(i, l)
    {
        specialSkillTypes.get(i)?.SetOptimizeEnable(l)
    }
    ExecuteCodeFunction(i, l)
    {
        return this.SpecialSkill ? this.SpecialSkill.ExecuteCodeFunction(i, l) : (0, CodeFunctionBase_1.createCodeFunctionFailureResult)("实体未配置SpecialSkill")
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
CharacterSpecialSkillComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(294)], CharacterSpecialSkillComponent);
exports.CharacterSpecialSkillComponent = CharacterSpecialSkillComponent;
//# sourceMappingURL=CharacterSpecialSkillComponent.js.map
