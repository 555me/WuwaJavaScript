"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeChapterGroupItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
QuestTreeDefine_1 = require("../../QuestTreeDefine");
QuestTreeChapterItem_1 = require("./QuestTreeChapterItem");
class QuestTreeChapterGroupItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ypt = [];
        this.KMd = [];
        this.XMd = [];
        this.YMd = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]]
    }
    OnStart()
    {
        this.KMd = [this.GetItem(6);
this.GetItem(7);
this.GetItem(8);
this.GetItem(9);
this.GetItem(10)];
        this.XMd = [this.GetItem(1);
this.GetItem(2);
this.GetItem(3);
this.GetItem(4);
this.GetItem(5)];
        this.YMd = [];
        for (let e = 0; e < QuestTreeDefine_1.QUEST_TREE_VIEW_CHAPTER_GROUP_LENGTH; e++) this.YMd.push(new QuestTreeChapterItem_1.QuestTreeChapterItem)
    }
    Refresh(e, t, s)
    {
        this.fLc(e)
    }
    async RefreshAsync(e)
    {
        await this.fLc(e)
    }
    async fLc(e)
    {
        if (!(0 === e.length || e.length > QuestTreeDefine_1.QUEST_TREE_VIEW_CHAPTER_GROUP_LENGTH))
        {
            this.ypt = e;
            var t = [];
            for (let e = 0; e < QuestTreeDefine_1.QUEST_TREE_VIEW_CHAPTER_GROUP_LENGTH; e++)
            {
                var s;
                r = this.ypt[e];
                r ? (s = this.YMd[e], t.push(s.LoadOrRefresh(r; this.KMd[e])); this.XMd[e].SetUIActive(!0)) : this.XMd[e].SetUIActive(!1)
            }
            await Promise.all(t)
        }
    }
    GetChapterToggleUiItem(e)
    {
        for (const t of this.YMd)
            if (t.GetChapterId() === e) return t.GetToggleUiItem()
    }
}
exports.QuestTreeChapterGroupItem = QuestTreeChapterGroupItem;
//# sourceMappingURL=QuestTreeChapterGroupItem.js.map
