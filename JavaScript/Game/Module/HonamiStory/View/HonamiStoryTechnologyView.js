"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTechnologyView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryBozaiTalkPanel_1 = require("./Items/HonamiStoryBozaiTalkPanel"),
    HonamiStoryTechnologyAreaItem_1 = require("./Items/HonamiStoryTechnologyAreaItem"),
    HonamiStoryTechnologyInfoPanel_1 = require("./Items/HonamiStoryTechnologyInfoPanel"),
    HonamiStoryTechnologyNodeItem_1 = require("./Items/HonamiStoryTechnologyNodeItem"),
    COST_ITEM_ID = 80600001;
class HonamiStoryTechnologyView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Nim = void 0, this.Vim = void 0, this.jim = void 0, this
            .ebl = void 0, this.Him = void 0, this.$im = !1, this.Qbf = -1, this.gVd = e => {
                e && (e.OnClickToggleBack || (e.OnClickToggleBack = this.jbe), this.$im || (this.Qbf === this
                    .Nim.GetNodeDataConfig()
                    .Id ? (this.Nim.SelectNode(), ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController.SetNavigationFocusForView(this.Nim.ToggleItem
                            .RootUIComp, !0, !0), this.$im = !0) : this.Qbf === e.GetNodeDataConfig()
                    .Id && (e.SelectNode(), ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController.SetNavigationFocusForView(e.ToggleItem.RootUIComp, !
                            0, !0), (e = this.Vim.GetItemByIndex(e.GetNodeDataConfig()
                            .Area - 1)) && this.Vim.LateScrollTo(e), this.$im = !0)))
            }, this.Qim = () => {
                var e;
                new UiAsyncTask_1.UiAsyncTask("TechNodeUpdate", async () => {
                        await this.Ajd()
                    })
                    .Run(), this.Him && (e = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(
                        5), this.Him.SetTalkInfoTextAndPlayAudio(e))
            }, this.CVd = () => {
                var e = new HonamiStoryTechnologyAreaItem_1.HonamiStoryTechnologyAreaItem;
                return e.OnAfterRefreshOneNode = this.gVd, e
            }, this.jbe = (e, i, t) => {
                this.ebl && this.ebl !== t && this.ebl.SetToggleState(0), this.ebl = t, ModelManager_1
                    .ModelManager.HonamiStoryModel.CurrentSelectNode = i, ModelManager_1.ModelManager
                    .HonamiStoryModel.CurrentSelectNodeItem = e, this.jim.Refresh(i)
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.Cjo = e => {
                var i = ModelManager_1.ModelManager.HonamiStoryModel;
                i.CurrentSelectNode && 1 === i.CurrentSelectNode.GetConfig.Type && UiManager_1.UiManager
                    .ResetToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.Nim = new HonamiStoryTechnologyNodeItem_1
            .HonamiStoryTechnologyNodeItem, this.jim = new HonamiStoryTechnologyInfoPanel_1
            .HonamiStoryTechnologyInfoPanel, this.Him = new HonamiStoryBozaiTalkPanel_1
            .HonamiStoryBozaiTalkPanel, this.Vim = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(3), this.CVd, this.GetItem(1)
                .GetOwner());
        var e = [this.lqe.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.Nim.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.jim.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.Him.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())],
            e = (await Promise.all(e), this.lqe.SetCloseCallBack(this.Jvt), this.Nim.OnClickToggleBack = this
                .jbe, ModelManager_1.ModelManager.HonamiStoryModel.CheckCurrentTalentTreeNode(), this.Qbf =
                ModelManager_1.ModelManager.HonamiStoryModel.CurrentSelectNode?.GetConfig.Id ?? -1, await this
                .Nim.RefreshNodeAsyncByData(ModelManager_1.ModelManager.HonamiStoryModel
                .GetFirstTechnologyNode()), [this.lqe.SetCurrencyItemList([COST_ITEM_ID]), this.Vim
                    .RefreshByDataAsync(ModelManager_1.ModelManager.HonamiStoryModel.GetTechAreaDataList)
                ]),
            i = (await Promise.all(e), this.Vim.GetScrollItemByIndex(ModelManager_1.ModelManager
                    .HonamiStoryModel.GetTechAreaDataList.length - 1)
                .CloseLineRight(), this.Vim.GetScrollItemList());
        for (let e = 0; e < i.length; e++) this.Vim.GetItemByIndex(e)
            .SetUIParent(this.GetItem(4));
        e = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(4);
        this.Him.SetTalkInfoTextAndPlayAudio(e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryTechNodeLevelUpdate, this.Qim),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, this.Cjo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryTechNodeLevelUpdate, this.Qim),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd, this.Cjo)
    }
    async Ajd() {
        var e = [],
            i = (this.Nim && e.push(this.Nim.RefreshNodeAsync()), this.Vim.GetScrollItemList());
        for (const t of i)
            for (const o of t.GetNodeItemMap.values()) e.push(o.RefreshNodeAsync());
        this.jim.Refresh(ModelManager_1.ModelManager.HonamiStoryModel.CurrentSelectNode), await Promise.all(e)
    }
}
exports.HonamiStoryTechnologyView = HonamiStoryTechnologyView;
//# sourceMappingURL=HonamiStoryTechnologyView.js.map
