"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDungeonSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchDungeonSelectRightPanel_1 = require("./FloroRanchDungeonSelectRightPanel"),
    FloroRanchDungeonItem_1 = require("./Item/FloroRanchDungeonItem"),
    FloroRanchSkillItem_1 = require("./Item/FloroRanchSkillItem");
class FloroRanchDungeonSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.XAu = 0, this.wmo = 0, this.YAu = [], this.aHu = void 0,
            this.JAu = void 0, this.wVl = void 0, this.lat = void 0, this.xpd = !1, this.Og = (e, i) => {
                this.aHu.LateScrollTo(this.aHu.GetItemByKey(e.Id)), this.aHu.SelectGridProxy(this.aHu
                        .GetScrollItemByKey(e.Id)
                        ?.GridIndex), this.GetItem(4)
                    ?.SetUIActive(e.IsUnLock), this.JAu?.RefreshDungeonInfo(e, i), this.GetButton(2)
                    ?.RootUIComp.SetUIActive(e.IsUnLock), e.IsUnLock || this.GetItem(10)
                    ?.SetUIActive(!1)
            }, this.RefreshRaceList = e => {
                this.YAu = e, this.JAu?.RefreshRaceList(e)
            }, this.D5C = (e, i) => {
                0 === e && this.RefreshSkillItem(i)
            }, this.h$p = e => {
                0 === e && this.RefreshSkillItemRedDot()
            }, this.ZAu = e => {
                this.XAu = e;
                var e = this.CNe.GetFloroRanchSubDungeonData(e),
                    i = (this.YAu = e.SelectedRaceIds, this.GetButton(2)
                        ?.RootUIComp.SetUIActive(e.IsUnLock), this.GetItem(10)
                        ?.SetUIActive(!e.IsUnLock), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                            "FloroRanchDayNum", e.MaxDays), e.MaxCoin),
                    i = ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(i);
                this.GetText(6)
                    ?.SetText(i), this.GetItem(4)
                    ?.SetUIActive(e.HasHistory), e.IsUnLock || (i = LevelGeneralCommons_1.LevelGeneralCommons
                        .GetConditionGroupHintText(e.ConditionId), this.wVl?.SetTextByTextId(i))
            }, this.ePu = () => {
                var e = new FloroRanchDungeonItem_1.FloroRanchDungeonItem;
                return e.SetToggleCallBack(this.Og), e
            }, this.AMo = () => {
                this.xpd || this.CloseMe()
            }, this.tPu = () => {
                this.xpd || (ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : this.YAu.includes(0) ?
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ChooseRace") :
                    0 === this.wmo ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "Farm_ChooseSkill") : (this.xpd = !0, this.GetButton(2)
                        ?.RootUIComp.SetUIActive(!1), this.GetItem(11)
                        ?.SetUIActive(!0), FloroRanchController_1.FloroRanchController
                        .SendFloroRanchStartPlayRequest(this.CNe.Id, this.XAu, this.YAu, this.wmo, () => {
                            this.xpd = !1, this.GetButton(2)
                                ?.RootUIComp.SetUIActive(!0), this.GetItem(11)
                                ?.SetUIActive(!1), this.CloseMe()
                        })))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.SpineSkeletonAnimationComponent],
            [8, UE.UIItem],
            [9, UE.UIScrollViewWithScrollbarComponent],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.tPu],
            [1, this.AMo]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var e = [],
            i = (this.aHu = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(9),
                this.ePu), this.CNe.GetFloroRanchDungeonDataList()),
            i = (e.push(this.aHu.RefreshByDataAsync(i, !0)), this.JAu = new FloroRanchDungeonSelectRightPanel_1
                .FloroRanchDungeonSelectRightPanel, this.JAu.OnSelectDifficultyCallBack = this.ZAu, e.push(this
                    .JAu.CreateThenShowByActorAsync(this.GetItem(3)
                        .GetOwner())), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, e
                .push(this.wVl.CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())), this.lat = new FloroRanchSkillItem_1.FloroRanchSkillItem, this.lat
                .ActivityDataType = 0, e.push(this.lat.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), await Promise.all(e), this.CNe.GetLatestUnlockSubDungeon()),
            e = this.CNe.GetFloroRanchDungeonData(i.InstanceId),
            e = (this.Og(e, i), ModelManager_1.ModelManager.FloroRanchModel.GetSkillStorageKeyByActivityType(
            0)),
            i = LocalStorage_1.LocalStorage.GetPlayer(e, 0),
            e = (this.RefreshSkillItem(i), 1 === this.CNe.ActivityDataType),
            i = FloroRanchDefine_1.FLORO_RANCH_OTHER_VIEW_SPINE_SCALE * (e ? FloroRanchDefine_1
                .FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR : 1);
        this.GetSpine(7)
            .GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass())
            .SetRelativeScale3D(new UE.Vector(i, i, i)), this.GetSpine(7)
            ?.SetAnimation(0, "idle", !0), this.GetItem(11)
            ?.SetUIActive(!1), this.xpd = !1
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchRaceRedDot, this.RefreshRaceList),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSkillChange, this.D5C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchSkillRedDotRefresh, this.h$p)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchRaceRedDot, this.RefreshRaceList),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSkillChange, this.D5C),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSkillRedDotRefresh, this.h$p)
    }
    RefreshSkillItem(e) {
        this.wmo = e, this.lat?.Refresh(e)
    }
    RefreshSkillItemRedDot() {
        this.lat?.RefreshRedDot()
    }
    OnBeforeDestroy() {
        this.xpd = !1
    }
}
exports.FloroRanchDungeonSelectView = FloroRanchDungeonSelectView;
//# sourceMappingURL=FloroRanchDungeonSelectView.js.map
