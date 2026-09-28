"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeNodeItemLoader = exports.QuestTreeNodeItemBase = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class QuestTreeNodeItemBase extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.HierarchyIndex = 0;
        this.Loader = void 0
    }
    Init(e)
    {
        this.Loader = e
    }
    GetAdditionalHeight()
    {
        return 0
    }
    UpdateDataList(e)
    {}
    LocateSelf(e = !0)
    {
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocatingHelper?.LocateToNode(this.GetRootItem(), e)
    }
    GetGuideFocusUiItem()
    {
        return this.GetRootItem()
    }
}
exports.QuestTreeNodeItemBase = QuestTreeNodeItemBase;
class QuestTreeNodeItemLoader
{
    constructor()
    {
        this.FRd = new Map
    }
    RegisterNodeType(e, t)
    {
        this.FRd.set(e, t)
    }
    async LoadNodeItem(e, t)
    {
        if (0 !== e.State)
        {
            var r = this.FRd.get(e.Config.NodeType);
            if (r) return (r = new r).Init(this), await r.CreateSelf(t), r.UpdateData(e), r
        }
    }
    async LoadNodeContainer(e, t)
    {
        var r = this.FRd.get(4);
        if (r) return (r = new r).Init(this), await r.CreateSelf(t), r.UpdateDataList?.(e), r
    }
    CreateLogicalNodeItem(e)
    {
        var e = this.FRd.get(e);
        if (e) return (e = new e).Init(this), e
    }
}
exports.QuestTreeNodeItemLoader = QuestTreeNodeItemLoader;
//# sourceMappingURL=QuestTreeNodeItemLoader.js.map
