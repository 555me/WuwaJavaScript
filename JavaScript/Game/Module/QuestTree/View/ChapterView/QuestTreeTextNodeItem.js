"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeTextNodeItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestTreeNodeItemLoader_1 = require("./IoC/QuestTreeNodeItemLoader");
class QuestTreeTextNodeItem extends QuestTreeNodeItemLoader_1.QuestTreeNodeItemBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Loader = void 0, this.VDd = void 0, this.Type = 2, this
            .HierarchyIndex = 0, this.Hea = void 0, this.kqe = () => {
                ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(this.Pe),
                    ControllerHolder_1.ControllerHolder.QuestTreeController.ReportClickNode(this.Pe),
                    ControllerHolder_1.ControllerHolder.QuestTreeController.OpenNodeDetailView(this.Pe)
            }, this.jDd = t => {
                t !== this.Pe ? this.GetExtendToggle(0)
                    .SetToggleState(0) : (this.GetExtendToggle(0)
                        .SetToggleState(1), this.LocateSelf())
            }, this.AOe = t => {
                t === this.Pe && this.nOe(t)
            }, this.HDd = (t, e) => {
                t !== this.Pe || this.Pe.BelongedNode || (this.LocateSelf(e), ControllerHolder_1
                    .ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this.RootItem, !0)
                    )
            }, this.Brm = () => {
                this.Pe && this.nOe(this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [24, UE.UIItem],
            [8, UE.UIItem],
            [23, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(8)
            .SetUIActive(!1), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .AddOnSelectedDataChange(this.jDd), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .AddOnLocatingNode(this.HDd), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .AddOnUpdateNode(this.Brm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .QuestTreeNodeDataUpdate, this.AOe)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, this.AOe),
            ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RemoveOnUpdateNode(this.Brm),
            ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RemoveOnLocatingNode(this.HDd),
            ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RemoveOnSelectedDataChange(this.jDd)
    }
    async CreateSelf(t) {
        await this.CreateThenShowByResourceIdAsync("UiItem_TaskTreeBranchB", t)
    }
    UpdateData(t) {
        this.Pe = t, this.nOe(t), this.owd(t), this.rwd(t)
    }
    Refresh(t, e, i) {
        this.UpdateData(t)
    }
    GetAdditionalHeight() {
        return 3 === this.Pe.NextQuestNode?.Config.NodeType && this.VDd ? this.VDd.GetAdditionalHeight() + this
            .GetExtendToggle(0)
            .GetRootComponent()
            .GetHeight() : 0
    }
    LocateSelf(t = !0) {
        var e = this.GetExtendToggle(0)
            .GetRootComponent();
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocatingHelper?.LocateToNode(e, t), !this.Pe
            .IsTracking && 2 !== this.Pe.State || this.Hea.PlayLevelSequenceByName("Jumpy")
    }
    nOe(t) {
        this.GetItem(4)
            .SetUIActive(!t.IsTracking && 1 === t.State), this.GetItem(1)
            .SetUIActive(!t.IsTracking && 4 === t.State), this.GetItem(2)
            .SetUIActive(!t.IsTracking && 2 === t.State), this.GetItem(3)
            .SetUIActive(t.IsTracking), this.GetItem(5)
            .SetUIActive(!t.IsTracking && 3 === t.State), this.SetSpriteByPath(t.TypeIconPath, this.GetSprite(
                6), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.Config.Name)
    }
    async rwd(t) {
        var e;
        4 === t.State && ((e = t.IsInPredecessorUnion()) && t.IsFirstNodeOfPredecessorUnion() ? this.VDd =
            await this.ewd(t.NextQuestNode) : !e && t.NextQuestNode && (this.VDd = await this.twd(t
                .NextQuestNode)))
    }
    owd(t) {
        this.nwd();
        var e = 1 === t.PreQuestNodes[0]?.Config.QuestType || 0 === t.PreQuestNodes.length;
        this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(t.Config.SortOrder < 0), this.GetItem(11)
            .SetUIActive(0 < t.Config.SortOrder && e && !t.BelongedNode), this.GetItem(12)
            .SetUIActive(!!t.BelongedNode), this.GetItem(24)
            .SetUIActive(t.IsInPredecessorUnion() && t.IsLastNodeOfPredecessorUnion() && 0 !== t.NextQuestNode
                ?.State && 4 === t.State), this.GetItem(23)
            .SetUIActive(t.IsInPredecessorUnion() && !t.IsFirstNodeOfPredecessorUnion() && !t
                .IsLastNodeOfPredecessorUnion() && 0 !== t.NextQuestNode?.State && 4 === t.State)
    }
    async twd(t) {
        var e;
        if (0 !== t.State) return e = 1 === t.Config.NodeType ? this.GetItem(20) : this.GetItem(22), (1 === t
                .Config.NodeType ? this.GetItem(19) : this.GetItem(21))
            .SetUIActive(!0), e.SetUIActive(!0), this.Loader.LoadNodeItem(t, e)
    }
    async ewd(t) {
        let e = void 0,
            i = void 0;
        if (0 !== t.State) return e = 1 === t.Config.NodeType ? (i = this.GetItem(15), this.GetItem(16)) : 2 ===
            t.Config.NodeType ? (i = this.GetItem(17), this.GetItem(18)) : (i = this.GetItem(13), this
                .GetItem(14)), i.SetUIActive(!0), e.SetUIActive(!0), this.Loader.LoadNodeItem(t, e)
    }
    nwd() {
        this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!1), this.GetItem(24)
            .SetUIActive(!1), this.GetItem(23)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!1), this.GetItem(17)
            .SetUIActive(!1), this.GetItem(18)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(19)
            .SetUIActive(!1), this.GetItem(20)
            .SetUIActive(!1), this.GetItem(21)
            .SetUIActive(!1), this.GetItem(22)
            .SetUIActive(!1)
    }
}
exports.QuestTreeTextNodeItem = QuestTreeTextNodeItem;
//# sourceMappingURL=QuestTreeTextNodeItem.js.map
