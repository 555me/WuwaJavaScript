"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeTalentTreeNodeData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class RoguelikeTalentTreeNodeData
{

    constructor(e)
    {

        this.Id = 0;
        this.TAe = void 0;
        this.HBC = void 0;
        this.SetNodeToggleState = void 0;
        this.Id = e
    }
    get Config()
    {

        return void 0 === this.TAe && (this.TAe = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueTalentTreeById(this.Id));
        this.TAe
    }
    get DescConfig()
    {

        return void 0 === this.HBC && (this.HBC = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueTalentTreeDescConfig(this.Config.Describe));
        this.HBC
    }
    get Index()
    {

        return this.Col - 1
    }
    get Row()
    {

        return this.Config.Row
    }
    get Col()
    {

        return this.Config.Column
    }
    get CurLevel()
    {

        return ModelManager_1.ModelManager.RoguelikeModel.RoguelikeSkillDataMap.get(this.Id)
    }
    get State()
    {

        var e = this.CurLevel;
        return -1 === e ? -1 : 0 === e ? 0 : 1
    }
    GetCostData()
    {

        var e;
        return 1 === this.State ? [] : [
        {

            ItemId: e = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId().SkillPoint,
            Count: ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e) ?? 0,
            Cost: this.Config.Consule[this.CurLevel] ?? 0
}]
    }
    CanAfford()
    {

        var e = this.GetCostData();
        return 0 === e.length || e[0].Count >= e[0].Cost
    }
}
exports.RoguelikeTalentTreeNodeData = RoguelikeTalentTreeNodeData;
//# sourceMappingURL=RoguelikeTalentTreeNodeData.js.map
