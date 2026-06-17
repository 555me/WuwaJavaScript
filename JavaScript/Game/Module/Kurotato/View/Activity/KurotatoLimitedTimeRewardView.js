"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLimitedTimeRewardView = void 0;
const UE = require("ue"),
    BackgroundCardById_1 = require("../../../../../Core/Define/ConfigQuery/BackgroundCardById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    HotKeyComponentUtil_1 = require("../../../UiNavigation/UIComponent/HotKeyComponentUtil"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    KurotatoLimitedTimeRewardBottomItem_1 = require("./KurotatoLimitedTimeRewardBottomItem"),
    KurotatoRewardItem_1 = require("./KurotatoRewardItem");
class KurotatoLimitedTimeRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.A4c = void 0, this.fDm = void 0, this.spg = void 0, this
            .npg = void 0, this.B7t = void 0, this.fVl = -1, this.Hwn = () => {
                var t = new TabItem;
                return t.SetTabClickCallback(this.l6c), t
            }, this.l6c = t => {
                this.fVl = t, this.B7t?.SelectGridProxy(t), this.apg(), this.npg?.ScrollToTopByIndex(0)
            }, this._qp = [1, 0, 2], this.Ffm = () => {
                var t = new KurotatoRewardItem_1.KurotatoRewardItem;
                return t.SetReceiveClickCallback(this.hpg), t
            }, this.lPe = () => {
                this.CloseMe()
            }, this.Og = () => {
                this.A4c?.Refresh(), this.apg()
            }, this.UOe = () => {
                var t = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig();
                t && (t = t.PersonalCardId) && ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(t)
            }, this.hpg = () => {
                var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                    .GetActivityData()
                    .GetLimitedTimeTaskCanClaimableIdListByTabId(this.fVl);
                t.length <= 0 || ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                    .RequestLimitTimeReward(t, this.Og)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.UOe]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData, this.Og)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData, this.Og)
    }
    OnStart() {
        this.lpg(), this.wsc(), this.A4c?.Refresh(), this.fDm = this.GetText(7), this.spg = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew("ActivityRemainingTime");
        var t = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()
            .PersonalCardId,
            t = BackgroundCardById_1.configBackgroundCardById.GetConfig(t);
        t && (this.GetText(8)
            ?.ShowTextNew(t.Title), this.GetText(9)
            ?.ShowTextNew(t.AttributesDescription))
    }
    wsc() {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.Hwn, this.GetItem(4)
            .GetOwner());
        var t = [...ConfigManager_1.ConfigManager.KurotatoConfig.GetAllRewardTabConfig()];
        this.B7t.RefreshByData(t, () => {
            this.B7t?.GetLayoutItemByIndex(0)
                ?.SetToggleSelect(!0, !0)
        })
    }
    lpg() {
        this.npg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.Ffm,
            void 0)
    }
    apg() {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .GetLimitedTimeTaskListByTabId(this.fVl);
        t.sort((t, e) => {
            t = t.Status, e = e.Status;
            return this._qp.indexOf(t) - this._qp.indexOf(e)
        }), this.npg?.RefreshByData(t, void 0, !0)
    }
    OnTick(t) {
        var e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(ActivityControllerHolder_1
            .ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .EndRewardTime, this.spg);
        this.fDm?.SetText(e)
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.A4c = new KurotatoLimitedTimeRewardBottomItem_1
            .KurotatoLimitedTimeRewardBottomItem;
        var t = [];
        t.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), t.push(this.A4c.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner())), await Promise.all(t), this.lqe.SetCloseCallBack(this.lPe)
    }
    OnBeforeShow() {
        HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "RewardTakeDataCallback", () =>
            ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .GetLastNotTakenScoreRewardIndex()), this.Og()
    }
}
exports.KurotatoLimitedTimeRewardView = KurotatoLimitedTimeRewardView;
class TabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vua = -1, this.HEu = void 0, this.Pa0 = () => {
            var [t, e] = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                .GetActivityData()
                .GetLimitedTimeTabRewardProgress(this.vua), i = ConfigManager_1.ConfigManager.KurotatoConfig
                .GetRewardTabConfigById(this.vua);
            i && (i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(i.Name) + `（${t}/${e}）`, this
                .GetText(0)
                ?.SetText(i))
        }, this.kqe = () => {
            this.HEu?.(this.vua)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData, this.Pa0)
    }
    OnBeforeHide() {
        this.UnBindRedDot(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnRefreshKurotatoLimitRewardData, this.Pa0)
    }
    Refresh(t, e, i) {
        this.vua = t.Id;
        var [r, o] = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
            .GetActivityData()
            .GetLimitedTimeTabRewardProgress(this.vua), t = ConfigManager_1.ConfigManager.TextConfig
            .GetMultiText(t.Name) + `（${r}/${o}）`;
        this.GetText(0)
            ?.SetText(t), this.BindRedDot("RedDotKurotatoLimitRewardTabItem", this.vua)
    }
    BindRedDot(t, e) {
        RedDotController_1.RedDotController.BindRedDot(t, this.GetItem(2), void 0, e)
    }
    UnBindRedDot() {
        RedDotController_1.RedDotController.UnBindRedDot("RedDotKurotatoLimitRewardTabItem")
    }
    SetTabClickCallback(t) {
        this.HEu = t
    }
    OnDeselected(t) {
        this.SetToggleSelect(!1, !1)
    }
    SetToggleSelect(t, e) {
        this.GetExtendToggle(1)
            ?.SetToggleStateForce(t ? 1 : 0, e)
    }
}
//# sourceMappingURL=KurotatoLimitedTimeRewardView.js.map
