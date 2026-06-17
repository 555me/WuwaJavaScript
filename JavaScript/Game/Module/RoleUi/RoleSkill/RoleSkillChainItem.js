"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSkillChainItem = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
RoleSkillTreeSkillItemBase_1 = require("./RoleSkillTreeSkillItemBase");
class RoleSkillChainItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SkillNodeItemList = [];
        this.LineItemList = [];
        this.IsSkillBranchEnable = !1
    }
    Update(i, e)
    {

        this.SkillNodeItemList[0].Update(i, e);
        let r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e).NodeIndex;
        t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(i);
        var a = (t = t || ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)).GetRoleSkillTreeConfig();
        for (let e = 1; e < this.SkillNodeItemList.length; e++)
            for (const l of a)
                if (1 === l.ParentNodes.length && l.ParentNodes[0] === r)
                {

                    this.SkillNodeItemList[e].Update(i, l.Id);
                    r = l.NodeIndex;
                    break
                } this.RefreshLine()
    }
    RefreshLine()
    {

        for (let e = 0; e < this.LineItemList.length; e++)
        {

            var i = e + 1;
            if (i >= this.SkillNodeItemList.length) return;
            var i = this.SkillNodeItemList[i];
            r = i.GetSkillNodeId();
            i = i.GetRoleId();
            i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(i, r);
            r = this.LineItemList[e];
            r.SetChangeColor(0 === i, r.changeColor)
        }
    }
    OnNodeLevelChange(e)
    {

        for (const i of this.SkillNodeItemList) i.OnNodeLevelChange(e);
        this.RefreshLine()
    }
    GetSkillNodeItems()
    {

        return this.SkillNodeItemList
    }
    SetSkillBranchEnable(e)
    {

        this.IsSkillBranchEnable = e
    }
    OnSkillBranchChanged()
    {

        for (const e of this.SkillNodeItemList) e.OnSkillBranchChanged()
    }
    FindDoubleTagSkillTog()
    {

        for (const e of this.SkillNodeItemList)
            if (e instanceof RoleSkillTreeSkillItemBase_1.RoleSkillTreeSkillItemBase && e.HasActiveBranchItem()) return e.GetRootItem()
    }
}
exports.RoleSkillChainItem = RoleSkillChainItem;
//# sourceMappingURL=RoleSkillChainItem.js.map
