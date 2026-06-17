"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchievementView = exports.RoguelikeAchievementItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    AchievementController_1 = require("../../Achievement/AchievementController"),
    ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../../Common/TabComponent/TabItem/CommonTabItem"),
    CommonTabItemBase_1 = require("../../Common/TabComponent/TabItem/CommonTabItemBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
class RoguelikeAchievementItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CommonGridItem = void 0, this.Data = void 0, this.OnBtnRewardClick = void 0,
            this.OnBtnRewardClickInternal = () => {
                this.OnBtnRewardClick?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.OnBtnRewardClickInternal]
        ]
    }
    OnStart() {
        void 0 === this.CommonGridItem && (this.CommonGridItem = new CommonItemSmallItemGrid_1
            .CommonItemSmallItemGrid, this.CommonGridItem.Initialize(this.GetItem(3)
                .GetOwner())), this.CommonGridItem.SetActive(!1)
    }
    GetKey(e, t) {
        return e.GetId()
    }
    Refresh(e, t, i) {
        this.Update(e)
    }
    Update(e = void 0) {
        switch (this.Data = e || this.Data, this.GetText(0)
            .SetText(this.Data.GetDesc()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "Rogue_Achievement_Progress", this.Data.GetCurrentProgress(), this.Data.GetMaxProgress()), this
            .Data.GetFinishState()) {
            case 1:
                this.GetItem(2)
                    .SetUIActive(!1), this.GetButton(4)
                    .RootUIComp.SetUIActive(!0), this.GetItem(6)
                    .SetUIActive(!1);
                break;
            case 0:
                this.GetItem(2)
                    .SetUIActive(!1), this.GetButton(4)
                    .RootUIComp.SetUIActive(!1), this.GetItem(6)
                    .SetUIActive(!0);
                break;
            case 2:
                this.GetItem(2)
                    .SetUIActive(!0), this.GetButton(4)
                    .RootUIComp.SetUIActive(!1), this.GetItem(6)
                    .SetUIActive(!1)
        }
        e = this.Data.GetRewards();
        0 < e.length && (this.CommonGridItem.SetActive(!0), this.CommonGridItem.Refresh(e[0]))
    }
}
exports.RoguelikeAchievementItem = RoguelikeAchievementItem;
class RoguelikeAchievementView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TabComponent = void 0, this.AchievementGroupDataList = [], this
            .AchievementScrollView = void 0, this.Adp = 0, this.OnAchievementDataWithIdNotify = e => {
                this.pqe(this.TabComponent.GetSelectedIndex())
            }, this.kho = () => {
                var e = new RoguelikeAchievementItem;
                return e.OnBtnRewardClick = this.FKa, e
            }, this.FKa = () => {
                var e = [];
                for (const t of ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(this.Adp))
                    1 === t.GetFinishState() && 0 < t.GetRewards()
                    .length && e.push(t.GetId());
                e.length <= 0 || AchievementController_1.AchievementController.RequestGetMultiAchievementReward(
                    e, [])
            }, this.CloseClick = () => {
                UiManager_1.UiManager.CloseView(this.Info.Name)
            }, this.R6e = (e, t) => {
                return new CommonTabItem_1.CommonTabItem
            }, this.pqe = e => {
                e = this.AchievementGroupDataList[e];
                this.RefreshAchievementList(e)
            }, this.yqe = e => {
                e = this.AchievementGroupDataList[e];
                return this.$30(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.AchievementController.RequestUpdateAchievementInfo();
        var e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            ?.SeasonData;
        if (void 0 !== e) {
            e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn);
            if (this.AchievementGroupDataList = ModelManager_1.ModelManager.AchievementModel
                .GetAchievementCategoryGroups(e.Achievement), this.AchievementGroupDataList.length <= 0) Log_1
                .Log.CheckError() && Log_1.Log.Error("Roguelike", 58, "RoguelikeAchievementView成就id无效", [
                    "AchievementId", e.Achievement.toString()
                ]);
            else {
                var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe),
                    t = (this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this
                            .GetItem(0), e, this.CloseClick), this.AchievementScrollView =
                        new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this
                            .kho), this.AchievementGroupDataList.length),
                    i = (await this.TabComponent.RefreshTabItemByLengthAsync(t), []);
                for (let e = 0; e < t; e++) {
                    var o = this.AchievementGroupDataList[e];
                    i.push(this.zKd(o))
                }
                await this.TabComponent.RefreshTabItemAsync(i), this.TabComponent.SelectToggleByIndex(0)
            }
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAchievementDataWithIdNotify, this
            .OnAchievementDataWithIdNotify)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAchievementDataWithIdNotify, this
            .OnAchievementDataWithIdNotify)
    }
    zKd(e) {
        var t = new CommonTabItemBase_1.CommonTabItemData;
        return t.RedDotName = "RoguelikeAchievementGroup", t.RedDotUid = e.GetId(), t.Data = this.$30(e), t
    }
    $30(e) {
        return new CommonTabData_1.CommonTabData(e.GetTexture(), new CommonTabTitleData_1.CommonTabTitleData(e
            .GetTitle()))
    }
    RefreshAchievementList(e) {
        this.Adp = e.GetId();
        e = ModelManager_1.ModelManager.AchievementModel.GetGroupAchievements(this.Adp);
        e.sort((e, t) => t.GetFinishSort() - e.GetFinishSort()), this.AchievementScrollView.RefreshByData(e,
        () => {
                var e = this.AchievementScrollView.GetScrollItemByIndex(0);
                e && this.AchievementScrollView.LateScrollTo(e.GetRootItem())
            })
    }
}
exports.RoguelikeAchievementView = RoguelikeAchievementView;
//# sourceMappingURL=RoguelikeAchievementView.js.map
