"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestTreeMainViewModel = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
QuestTreeDefine_1 = require("../QuestTreeDefine");
QuestTreeNodeLocatingHelper_1 = require("../View/ChapterView/QuestTreeNodeLocatingHelper");
class QuestTreeMainViewModel
{

    constructor()
    {

        this.LocatingHelper = void 0;
        this.ShouldLocateToDefaultNode = !0;
        this.eUd = []
    }
    static Create()
    {

        return new QuestTreeMainViewModel
    }
    InitLocatingHelper(e)
    {

        this.LocatingHelper || (this.LocatingHelper = new QuestTreeNodeLocatingHelper_1.QuestTreeNodeLocatingHelper(e))
    }
    OnViewClose()
    {

        this.Clear()
    }
    Clear()
    {

        this.eUd.length = 0;
        this.LocatingHelper && (this.LocatingHelper.Clear(); this.LocatingHelper = void 0)
    }
    GetViewDataList()
    {

        var t = [];
        i = ModelManager_1.ModelManager.QuestTreeModel.GetVisibleChapterDataList();
        for (let e = 0; e < i.length; e += QuestTreeDefine_1.QUEST_TREE_VIEW_CHAPTER_GROUP_LENGTH)
        {

            var r = i.slice(e, e + QuestTreeDefine_1.QUEST_TREE_VIEW_CHAPTER_GROUP_LENGTH);
            t.push(r)
        }
        return t
    }
    AddOnLocatingNode(e)
    {

        this.eUd.push(e)
    }
    RemoveOnLocatingNode(e)
    {

        e = this.eUd.indexOf(e); -
        1 !== e && this.eUd.splice(e, 1)
    }
    LocateNode(e; t = !0)
    {

        for (const i of this.eUd) i(e, t)
    }
    GetDefaultLocatingNode()
    {

        var e = ModelManager_1.ModelManager.QuestTreeModel.GetVisibleChapterDataList();
        let t = void 0;
        for (const i of e)
        {

            if (i.IsTracking) return i;
            i.IsUnlock && (t = i)
        }
        return t ?? e[e.length - 1]
    }
    SetShouldLocateToDefaultNode(e)
    {

        this.ShouldLocateToDefaultNode = e
    }
}
exports.QuestTreeMainViewModel = QuestTreeMainViewModel;
//# sourceMappingURL=QuestTreeMainViewModel.js.map
