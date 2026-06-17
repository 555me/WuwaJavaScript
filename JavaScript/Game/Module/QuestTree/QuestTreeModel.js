"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestTreeModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
QuestTreeChapterData_1 = require("./Data/QuestTreeChapterData");
QuestTreeNodeData_1 = require("./Data/QuestTreeNodeData");
QuestTreeChapterViewModel_1 = require("./ViewModel/QuestTreeChapterViewModel");
QuestTreeMainViewModel_1 = require("./ViewModel/QuestTreeMainViewModel");
class QuestTreeModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.QMd = new Map;
        this.ViewModelMain = QuestTreeMainViewModel_1.QuestTreeMainViewModel.Create();
        this.ViewModelChapter = QuestTreeChapterViewModel_1.QuestTreeChapterViewModel.Create();
        this.VVd = void 0
    }
    OnInit()
    {

        for (const t of ConfigManager_1.ConfigManager.QuestTreeConfig.GetAllChapters())
        {

            var e = QuestTreeChapterData_1.QuestTreeChapterData.Create(t);
            this.QMd.set(e.Id, e)
        }
        return !0
    }
    OnClear()
    {

        for (const e of this.QMd.values()) e.Clear();
        return this.QMd.clear();
        this.ViewModelMain.Clear(), !0
    }
    GetChapterDataById(e)
    {

        return this.QMd.get(e)
    }
    GetAllChapterData()
    {

        return Array.from(this.QMd.values())
    }
    GetVisibleChapterDataList()
    {

        var e = [];
        t = this.GetAllChapterData();
        let r = 0;
        a = t.length - 1;
        for (; 0 <= a;)
        {

            if (t[a].IsUnlock) break;
            a--
        }
        for (; r < t.length && r <= a + 1;)
        {

            var o = t[r];
            e.push(o), r++
        }
        return e
    }
    GetAllAcceptableNodeList()
    {

        var e = [];
        for (const t of this.QMd.values())
            for (const r of t.GetAcceptableNodeList()) e.push(r);
        return e
    }
    GetCurTrackingChapterData()
    {

        for (const e of this.QMd.values())
            if (e.IsTracking) return e
    }
    GetOrCreateDummyQuestTreeNodeData(e)
    {

        return this.VVd || (this.VVd = QuestTreeNodeData_1.QuestTreeNodeData.CreateDummyNode(e));
        this.VVd
    }
    GetNodeDataFromQuestId(e)
    {

        for (const t of this.QMd.values())
            for (const r of t.NodeMap.values())
                if (3 !== r.Config.NodeType && r.Config.QuestArray.includes(e)) return r
    }
    GetNodeDataFromNodeId(e)
    {

        for (const r of this.QMd.values())
        {

            var t = r.NodeMap.get(e);
            if (t) return t
        }
    }
}
exports.QuestTreeModel = QuestTreeModel;
//# sourceMappingURL=QuestTreeModel.js.map
