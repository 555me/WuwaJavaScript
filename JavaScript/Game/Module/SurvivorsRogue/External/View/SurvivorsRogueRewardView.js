"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    SurvivorsActivityDefine_1 = require("../../Activity/SurvivorsActivityDefine"),
    SurvivorsRewardTabItem_1 = require("../Components/SurvivorsRewardTabItem"),
    SurvivorsRewardTaskItem_1 = require("../Components/SurvivorsRewardTaskItem"),
    SurvivorsScoreProgressPanel_1 = require("../Components/SurvivorsScoreProgressPanel");
class SurvivorsRogueRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.ActivityDataBase = void 0, this.nGd = -1, this.B7t = void 0, this.qoh =
            void 0, this.hfl = void 0, this.Ftl = "", this.JSi = e => {
                if (this.ActivityDataBase.Id === e) {
                    for (const i of this.B7t.GetLayoutItemList()) i.RefreshRedDot();
                    this.Ooh(), this.dx_()
                }
            }, this.Hwn = () => {
                return new SurvivorsRewardTabItem_1.SurvivorsRewardTabItem
            }, this.HEu = e => {
                this.nGd !== e.Type && -1 !== this.nGd && this.B7t.GetLayoutItemByKey(this.nGd)
                    ?.SetToggleState(!1, !1), this.B7t.SelectGridProxy(e.Index), this.nGd = e.Type, this.Ooh()
            }, this.sGd = e => this.ActivityDataBase.GetTypeRedDotState(e.Type), this.VOe = () => {
                var e = new SurvivorsRewardTaskItem_1.SurvivorsRewardTaskItem;
                return e.OnGetBtnClick = this.W9u, e
            }, this.W9u = () => {
                var e = this.ActivityDataBase.GetAvailableGetTaskRewardIdsByType(this.nGd);
                0 < e.length && SurvivorsActivityController_1.SurvivorsActivityController.RequestGetRewardTask(
                    e)
            }, this.dx_ = () => {
                const e = this.ActivityDataBase.GetAllMilestoneReward(),
                    i = this.ActivityDataBase.GetMilestoneItemCount();
                var t = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueRewardView.RefreshProgressItem",
            async () => {
                        await this.hfl.RefreshProgressItem(i, e)
                    });
                this.RunAsyncTask(t)
            }, this.mx_ = () => {
                var e = this.ActivityDataBase.GetAllAvailableGetMilestoneRewardIds();
                0 < e.length && SurvivorsActivityController_1.SurvivorsActivityController.RequestGetRewardScore(
                    e)
            }, this.$Eu = () => {
                var e = ModelManager_1.ModelManager.SurvivorsRogueModel.GetRogueActivityConfig()
                    ?.TaskDisplayItemId;
                e && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.$Eu]
        ]
    }
    async OnBeforeStartAsync() {
        this.ActivityDataBase = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
        var e = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            e = (e.SetCloseCallBack(this.AMo), e.SetHelpCallBack(() => {
                    ControllerHolder_1.ControllerHolder.SurvivorsRogueController.OpenRogueHelp()
                }), this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.Hwn), this
                .qoh = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this
                    .VOe), []);
        this.hfl = new SurvivorsScoreProgressPanel_1.SurvivorsScoreProgressPanel, e.push(this.hfl
                .CreateByActorAsync(this.GetItem(6)
                    .GetOwner())), this.hfl.OnClickToGet = this.mx_, this.AddChild(this.hfl), e.push(this.B7t
                .RefreshByDataAsync(this.aGd())), await Promise.all(e), this.Ftl = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.dx_(), this.sSt(), this.B7t
            .GetLayoutItemByIndex(0)
            ?.SetToggleState(!0, !0)
    }
    OnBeforeShow() {
        SurvivorsActivityController_1.SurvivorsActivityController.CheckIsActivityClose()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    aGd() {
        var e = [],
            i = Array.from(this.ActivityDataBase.RewardType2TaskIdList.keys())
            .sort((e, i) => e - i),
            t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsActivityConfigByActivityId(this
                .ActivityDataBase.Id);
        let r = 0;
        for (const o of i) {
            var s = new SurvivorsActivityDefine_1.SurvivorRewardTaskTabData;
            s.Type = o, s.Index = r, s.NameTextId = t?.TaskType.get(o), s.ClickedCallback = this.HEu, s
                .RefreshRedDot = this.sGd, e.push(s), r++
        }
        return e
    }
    Ooh() {
        var e = this.ActivityDataBase.GetRewardTaskDataListByTypeId(this.nGd);
        this.qoh.RefreshByData(e, () => {
            this.qoh.ScrollToTop(0)
        }, !0)
    }
    OnTick(e) {
        this.sSt()
    }
    sSt() {
        var e;
        this.ActivityDataBase?.CheckIfInOpenTime() && (e = ModelManager_1.ModelManager.ActivityModel
            .GetRemainTimeText(this.ActivityDataBase.EndOpenTime, this.Ftl), this.GetText(7)
            ?.SetText(e))
    }
}
exports.SurvivorsRogueRewardView = SurvivorsRogueRewardView;
//# sourceMappingURL=SurvivorsRogueRewardView.js.map
