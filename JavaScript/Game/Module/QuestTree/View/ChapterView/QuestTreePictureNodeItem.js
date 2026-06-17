"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreePictureNodeItem = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestTreeNodeItemLoader_1 = require("./IoC/QuestTreeNodeItemLoader"),
    EPS = 1;
class QuestTreePictureNodeItem extends QuestTreeNodeItemLoader_1.QuestTreeNodeItemBase {
    constructor() {
        super(...arguments), this.Loader = void 0, this.Pe = void 0, this.YRd = void 0, this.FTm = void 0, this
            .Hea = void 0, this.VDd = void 0, this.Type = 1, this.HierarchyIndex = 0, this
            .OriginalAdditionalTopHeight = 0, this.OriginalAdditionalBottomHeight = 0, this.Rom = 0, this.sKe =
            TickSystem_1.TickSystem.InvalidId, this.J_ = t => {
                this.zRd();
                var i = this.GetUiSizeControlByOther(34),
                    e = this.YRd.GetLayoutItemByIndex(this.YRd.GetDatas()
                        .length - 1);
                e && i.SetAdditionalHeight(this.Rom - e.GetAdditionalHeight())
            }, this.eTt = () => {
                ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(this.Pe),
                    ControllerHolder_1.ControllerHolder.QuestTreeController.ReportClickNode(this.Pe), this.Pe
                    .IsDummy ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "QuestTree_ToBeContinued"), this.GetExtendToggle(0)
                        .SetToggleState(0)) : ControllerHolder_1.ControllerHolder.QuestTreeController
                    .OpenNodeDetailView(this.Pe)
            }, this.jDd = t => {
                t !== this.Pe ? this.GetExtendToggle(0)
                    .SetToggleState(0) : (this.GetExtendToggle(0)
                        .SetToggleState(1), this.LocateSelf())
            }, this.AOe = t => {
                t === this.Pe && this.nOe(t)
            }, this.HDd = (t, i) => {
                t === this.Pe && (this.LocateSelf(i), ControllerHolder_1.ControllerHolder
                    .UiNavigationNewController.SetNavigationFocusForView(this.RootItem, !0))
            }, this.Brm = () => {
                this.Pe && this.nOe(this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [16, UE.UIVerticalLayout],
            [17, UE.UIItem],
            [18, UE.UIVerticalLayout],
            [19, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [31, UE.UIItem],
            [9, UE.UIItem],
            [30, UE.UIItem],
            [33, UE.UISizeControlByOther],
            [32, UE.UISizeControlByOther],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [34, UE.UISizeControlByOther]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.YRd = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(18), () => this.Loader.CreateLogicalNodeItem(4), void 0, !0),
            this.FTm = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(16), () => this.Loader
                .CreateLogicalNodeItem(4), void 0, !0), this.OriginalAdditionalTopHeight = this
            .GetUiSizeControlByOther(32)
            .GetAdditionalHeight(), this.OriginalAdditionalBottomHeight = this.GetUiSizeControlByOther(33)
            .GetAdditionalHeight(), this.GetItem(9)
            .SetUIActive(!1), this.Rom = this.GetUiSizeControlByOther(34)
            .GetAdditionalHeight(), this.sKe = TickSystem_1.TickSystem.Add(this.J_, "QuestTreePictureNodeItem",
                0, !0, void 0, !0)
            ?.Id ?? TickSystem_1.TickSystem.InvalidId, ModelManager_1.ModelManager.QuestTreeModel
            .ViewModelChapter.AddOnSelectedDataChange(this.jDd), ModelManager_1.ModelManager.QuestTreeModel
            .ViewModelChapter.AddOnLocatingNode(this.HDd), ModelManager_1.ModelManager.QuestTreeModel
            .ViewModelChapter.AddOnUpdateNode(this.Brm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .QuestTreeNodeDataUpdate, this.AOe)
    }
    OnBeforeDestroy() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
                TickSystem_1.TickSystem.InvalidId), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .QuestTreeNodeDataUpdate, this.AOe), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .RemoveOnUpdateNode(this.Brm), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .RemoveOnLocatingNode(this.HDd), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .RemoveOnSelectedDataChange(this.jDd), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .RemoveHeightBalanceValue(this.Pe.Id)
    }
    async CreateSelf(t) {
        await this.CreateThenShowByResourceIdAsync("UiItem_TaskTreeBranch", t)
    }
    UpdateData(t) {
        this.yWd(t)
    }
    async yWd(t) {
        this.Pe = t, this.nOe(this.Pe), await this.JRd(this.Pe);
        var i = (1 === t.PreQuestNodes[0]?.Config.QuestType || 0 === t.PreQuestNodes.length) && 1 !== t.Config
            .QuestType;
        this.GetItem(10)
            .SetUIActive(t.Config.SortOrder < 0), this.GetItem(11)
            .SetUIActive(i && 0 < t.Config.SortOrder), this.GetUiSizeControlByOther(33)
            .GetRootComponent()
            .SetUIActive(1 === t.Config.QuestType), this.GetUiSizeControlByOther(32)
            .GetRootComponent()
            .SetUIActive(1 === t.Config.QuestType)
    }
    Refresh(t, i, e) {
        this.UpdateData(t)
    }
    async RefreshAsync(t) {
        await this.yWd(t)
    }
    GetAdditionalHeight() {
        return 3 === this.Pe.NextQuestNode?.Config.NodeType && this.VDd ? this.VDd.GetAdditionalHeight() + this
            .GetExtendToggle(0)
            .GetRootComponent()
            .GetHeight() : 0
    }
    LocateSelf(t = !0) {
        var i = this.GetExtendToggle(0)
            .GetRootComponent();
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocatingHelper?.LocateToNode(i, t), this.Hea
            .PlayLevelSequenceByName("Jumpy")
    }
    nOe(t) {
        this.SetTextureByPath(t.ImageSmall, this.GetTexture(1)), this.GetItem(2)
            .SetUIActive(!t.IsTracking && 1 === t.State), this.GetItem(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!t.IsTracking && 2 === t.State), this.GetItem(5)
            .SetUIActive(t.IsTracking), this.GetItem(6)
            .SetUIActive(3 === t.State), this.SetSpriteByPath(t.TypeIconPath, this.GetSprite(7), !1), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(8), t.Name);
        t = this.GetExtendToggle(0)
            .GetRootComponent()
            .GetHeight();
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RecordToggleHeight(t)
    }
    async JRd(t) {
        if (this.ZRd(), 4 === t.State) {
            var i = t.IsFirstNodeOfPredecessorUnion(),
                e = t.IsLastNodeOfPredecessorUnion(),
                s = t.IsInPredecessorUnion();
            if (1 === t.Config.QuestType) {
                this.GetItem(12)
                    .SetUIActive(!t.IsLastMainNodeOfChapter());
                var h = t.GetDirectChildrenGroupsInUpArea(),
                    r = (0 < h.length && (r = h[0][0], this.GetItem(14)
                            .SetUIActive(1 === r.Config.NodeType), this.GetItem(15)
                            .SetUIActive(1 !== r.Config.NodeType), this.GetItem(13)
                            .SetUIActive(!0), this.GetVerticalLayout(16)
                            .GetRootComponent()
                            .SetUIActive(!0), await this.FTm.RefreshByDataAsync(h)), t
                        .GetDirectChildrenGroupsInDownArea());
                0 < r.length && (this.GetItem(17)
                    .SetUIActive(!0), this.GetVerticalLayout(18)
                    .GetRootComponent()
                    .SetUIActive(!0), await this.YRd.RefreshByDataAsync(r))
            } else if (s && i) {
                if (!t.NextQuestNode || 0 === t.NextQuestNode.State) return;
                await this.ewd(t.NextQuestNode), this.GetItem(22)
                    .SetUIActive(1 === t.NextQuestNode.Config.NodeType), this.GetItem(20)
                    .SetUIActive(3 !== t.NextQuestNode.Config.NodeType), this.GetItem(24)
                    .SetUIActive(2 === t.NextQuestNode.Config.NodeType)
            } else if (1 === (t.NextQuestNode?.PreQuestNodes?.length ?? 0)) {
                if (!t.NextQuestNode || 0 === t.NextQuestNode.State) return;
                await this.twd(t.NextQuestNode), this.GetItem(26)
                    .SetUIActive(1 === t.NextQuestNode.Config.NodeType), this.GetItem(28)
                    .SetUIActive(1 !== t.NextQuestNode.Config.NodeType)
            }
            this.GetItem(31)
                .SetUIActive(e), this.GetItem(30)
                .SetUIActive(s && !i && !e)
        }
    }
    async twd(t) {
        var i = 1 === t.Config.NodeType ? this.GetItem(27) : this.GetItem(29);
        this.VDd = await this.Loader.LoadNodeItem(t, i)
    }
    async ewd(t) {
        let i = void 0;
        switch (t.Config.NodeType) {
            case 1:
                i = this.GetItem(23);
                break;
            case 2:
                i = this.GetItem(25);
                break;
            case 3:
                i = this.GetItem(21);
                break;
            default:
                i = this.GetItem(23)
        }
        this.VDd = await this.Loader.LoadNodeItem(t, i)
    }
    zRd() {
        var t, i, e, s, h;
        1 !== this.Pe.Config.QuestType || (t = this.GetUiSizeControlByOther(33), e = (i = this
                .GetUiSizeControlByOther(32))
            .GetRootComponent()
            .GetHeight() - i.GetAdditionalHeight(), h = (s = t.GetRootComponent()
                .GetHeight() - t.GetAdditionalHeight()) - e, ModelManager_1.ModelManager.QuestTreeModel
            .ViewModelChapter.RecordHeightBalanceValue(this.Pe.Id, e, s), Math.abs(h) <= EPS) || (0 < h ? i
            .SetAdditionalHeight(this.OriginalAdditionalTopHeight + e + h) : t.SetAdditionalHeight(this
                .OriginalAdditionalBottomHeight + s - h))
    }
    ZRd() {
        this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1), this.GetVerticalLayout(16)
            .GetRootComponent()
            .SetUIActive(!1), this.GetItem(17)
            .SetUIActive(!1), this.GetVerticalLayout(18)
            .GetRootComponent()
            .SetUIActive(!1), this.GetItem(19)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.GetItem(31)
            .SetUIActive(!1), this.GetItem(30)
            .SetUIActive(!1), this.GetItem(20)
            .SetUIActive(!1), this.GetItem(21)
            .SetUIActive(!1), this.GetItem(22)
            .SetUIActive(!1), this.GetItem(23)
            .SetUIActive(!1), this.GetItem(24)
            .SetUIActive(!1), this.GetItem(25)
            .SetUIActive(!1), this.GetItem(26)
            .SetUIActive(!1), this.GetItem(27)
            .SetUIActive(!1), this.GetItem(28)
            .SetUIActive(!1), this.GetItem(29)
            .SetUIActive(!1)
    }
}
exports.QuestTreePictureNodeItem = QuestTreePictureNodeItem;
//# sourceMappingURL=QuestTreePictureNodeItem.js.map
