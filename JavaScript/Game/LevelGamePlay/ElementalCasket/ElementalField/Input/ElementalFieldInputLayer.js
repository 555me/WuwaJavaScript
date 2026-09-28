"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldInputLayer = void 0;
const InputEnums_1 = require("../../../../Input/InputEnums");
InputLayer_1 = require("../../../../Input/InputLayer");
ModelManager_1 = require("../../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
ELEMENTAL_FIELD_SKILL_ID = 210060;
ELEMENTAL_BURST_SKILL_ID = 210064;
class ElementalFieldInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.IgM = new Set([InputEnums_1.EInputAction.幻象2, InputEnums_1.EInputAction.大招])
    }
    GetLayerType()
    {
        return 8
    }
    HandlePress(e, n)
    {
        if (this.IgM.has(e)) return ElementalFieldInputLayer.GetSwallowCommand();
        if (e === InputEnums_1.EInputAction.技能1)
        {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            t = e?.GetComponent(45);
            if (t) return e = e.GetComponent(225)?.HasTag(ElementalCasketDefine_1.bossCustomElementalFieldTag) ? ELEMENTAL_BURST_SKILL_ID : ELEMENTAL_FIELD_SKILL_ID, t.BeginSkillAsync(e,
            {
                Reason: "ElementalFieldInputLayer, Toggle Skill"
            });
            ElementalFieldInputLayer.GetSwallowCommand()
        }
    }
    HandleRelease(e, n)
    {
        if (this.IgM.has(e) || e === InputEnums_1.EInputAction.技能1) return ElementalFieldInputLayer.GetSwallowCommand()
    }
    HandleHold(e, n)
    {
        if (this.IgM.has(e) || e === InputEnums_1.EInputAction.技能1) return ElementalFieldInputLayer.GetSwallowCommand()
    }
}
exports.ElementalFieldInputLayer = ElementalFieldInputLayer;
//# sourceMappingURL=ElementalFieldInputLayer.js.map
