"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeSeriesNodeItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestTreeNodeItemLoader_1 = require("./IoC/QuestTreeNodeItemLoader");
class QuestTreeSeriesNodeItem extends QuestTreeNodeItemLoader_1.QuestTreeNodeItemBase {
    constructor() {
        super(...arguments), this.Loader = void 0, this.Pe = void 0, this.iwd = void 0, this.Type = 3, this
            .HierarchyIndex = 0, this.$Dd = !1, this.Ijd = void 0, this.bom = void 0, this.Rom = 0, this.N8e =
            () => {
                this.$Dd = !this.$Dd, this.SWd(this.$Dd)
            }, this.HDd = (e, t) => {
                e !== this.Pe && e?.BelongedNode !== this.Pe || (this.LocateSelf(t), ControllerHolder_1
                    .ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(this.RootItem, !
                    0), e.IsTracking && this.Ijd.PlayLevelSequenceByName("Jumpy"))
            }, this.krm = e => {
                e !== this.Pe && e?.BelongedNode !== this.Pe || this.nOe(this.Pe)
            }, this.Brm = () => {
                this.Pe && this.nOe(this.Pe)
            }, this.wom = e => {
                this.GetUiSizeControlByOther(14)
                    .SetAdditionalHeight(e)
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
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UISizeControlByOther]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.iwd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), () => this.Loader
                .CreateLogicalNodeItem(2)), this.Ijd = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetRootItem()), this.bom = (0, puerts_1.toManualReleaseDelegate)(this.wom), this.Rom = this
            .GetUiSizeControlByOther(14)
            .GetAdditionalHeight(), this.GetExtendToggle(0)
            .bLockStateOnSelect = !1, ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .AddOnLocatingNode(this.HDd), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .AddOnUpdateNode(this.Brm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .QuestTreeNodeDataUpdate, this.krm)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, this.krm), this.Ijd
            .Clear(), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RemoveOnUpdateNode(this.Brm),
            ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RemoveOnLocatingNode(this.HDd), this
            .bom && ((0, puerts_1.releaseManualReleaseDelegate)(this.wom), this.bom = void 0)
    }
    async CreateSelf(e) {
        await this.CreateThenShowByResourceIdAsync("UiItem_TaskTreeBranchTab", e)
    }
    UpdateData(e) {
        var t = 0 === (this.Pe = e)
            .PreQuestNodes.length || 1 === e.PreQuestNodes[0]?.Config.QuestType;
        this.nOe(e), this.rwd(e.GetIncludeNodes()), this.GetItem(10)
            .SetUIActive(t), this.GetItem(9)
            .SetUIActive(!t), this.qrm(!0)
    }
    GetAdditionalHeight() {
        return this.GetRootItem()
            .GetHeight()
    }
    nOe(e) {
        this.GetItem(4)
            .SetUIActive(!e.IsTracking && 1 === e.State), this.GetItem(1)
            .SetUIActive(!e.IsTracking && 4 === e.State), this.GetItem(2)
            .SetUIActive(!e.IsTracking && 2 === e.State), this.GetItem(3)
            .SetUIActive(e.IsTracking), this.GetItem(5)
            .SetUIActive(!e.IsTracking && 3 === e.State), this.SetSpriteByPath(e.TypeIconPath, this.GetSprite(
                6), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.Config.Name);
        var [e, t] = e.GetIncludeNodesProgress();
        this.GetText(8)
            .SetText(e + "/" + t)
    }
    rwd(e) {
        this.iwd.RefreshByData(e, void 0, !0)
    }
    async SWd(e) {
        var t = ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.View.GetScrollView();
        t.SetHorizontal(!1), e ? (this.Ijd.PlaySequenceAsync("CloseList", new CustomPromise_1.CustomPromise),
                await TimerSystem_1.TimerSystem.Wait(200), this.Lom()) : (this.Pom(), this.qrm(!0), await this
                .Ijd.PlaySequenceAsync("OpenList", new CustomPromise_1.CustomPromise)), await TimerSystem_1
            .TimerSystem.Wait(500), t.SetHorizontal(!0)
    }
    qrm(e) {
        this.Pe.IsLastNodeOfMainQuestChildren() ? this.GetUiSizeControlByOther(14)
            .GetRootComponent()
            .SetUIActive(!1) : this.GetUiSizeControlByOther(14)
            .GetRootComponent()
            .SetUIActive(e)
    }
    Pom() {
        var e = this.GetUiSizeControlByOther(14),
            t = -(this.GetVerticalLayout(12)
                .GetRootComponent()
                .GetHeight() + this.Rom),
            i = this.Rom;
        e.SetAdditionalHeight(t), UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.bom, t, i, .3)
    }
    Lom() {
        var e = this.Rom,
            t = -this.GetVerticalLayout(12)
            .GetRootComponent()
            .GetHeight();
        UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.bom, e, t, .3)
    }
}
exports.QuestTreeSeriesNodeItem = QuestTreeSeriesNodeItem;
//# sourceMappingURL=QuestTreeSeriesNodeItem.js.map
