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
        this.VVd = void 0;
        this.qsS = new Set;
        this.FsS = new Set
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
        this.qsS.clear();
        this.FsS.clear();
        this.ViewModelMain.Clear(), !0
    }
    UpdateServerUnlockInfo(e, t)
    {
        this.qsS.clear();
        for (const r of e) this.qsS.add(r);
        this.FsS.clear();
        for (const o of t) this.FsS.add(o)
    }
    IsNodeUnlockedByServer(e)
    {
        return this.FsS.has(e)
    }
    IsChapterUnlockedByServer(e)
    {
        return this.qsS.has(e)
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
        o = t.length - 1;
        for (; 0 <= o;)
        {
            if (t[o].IsUnlock) break;
            o--
        }
        for (; r < t.length && r <= o + 1;)
        {
            var s = t[r];
            e.push(s), r++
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
