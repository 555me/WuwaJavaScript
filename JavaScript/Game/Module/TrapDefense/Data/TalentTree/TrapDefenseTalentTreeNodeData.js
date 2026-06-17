"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseTalentTreeNodeData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class TrapDefenseTalentTreeNodeData
{

    constructor()
    {

        this.Id = 0;
        this.Config = void 0;
        this.IsUnlock = !1
    }
    get Row()
    {

        return this.Config.Row
    }
    get Col()
    {

        return this.Config.Col
    }
    get Type()
    {

        return this.Config.Type
    }
    get Index()
    {

        return 2 * (this.Type - 1) + this.Col - 1
    }
    get Icon()
    {

        return this.Config.IconPath
    }
    get IconBig()
    {

        return this.Config.IconPathBig
    }
    get Desc()
    {

        return this.Config.Desc
    }
    get Name()
    {

        return this.Config.Name
    }
    static Create(e)
    {

        var t = new TrapDefenseTalentTreeNodeData;
        return t.Config = e;
        t.Id = e.Id, t
    }
    SetUnlock()
    {

        this.IsUnlock = !0
    }
    GetCostData()
    {

        return this.IsUnlock ? [] : [
        {

            ItemId: ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTalentTreeCurrencyItemId(),
            Count: ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.RemainPoints,
            Cost: this.Config.UnlockCost
}]
    }
}
exports.TrapDefenseTalentTreeNodeData = TrapDefenseTalentTreeNodeData;
//# sourceMappingURL=TrapDefenseTalentTreeNodeData.js.map
