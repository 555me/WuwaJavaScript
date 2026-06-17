"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringMonorRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../../../../../../GameSettings/GameSettingsDeviceRender"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    SpringManorDefine_1 = require("../../SpringManorDefine"),
    SpringManorRewardBottomItem_1 = require("./SpringManorRewardBottomItem"),
    SpringManorRewardQuestItem_1 = require("./SpringManorRewardQuestItem");
class SpringMonorRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.B7t = void 0, this.npg = void 0, this.fVl = -1, this.A4c =
            void 0, this.fDm = void 0, this.spg = void 0, this.Og = () => {
                this.B7t?.RefreshWithoutDataSync(), this.apg(), this.A4c?.Refresh()
            }, this.Hwn = () => {
                var e = new TabItem;
                return e.SetTabClickCallback(this.l6c), e
            }, this.l6c = e => {
                this.fVl = e, this.B7t?.SelectGridProxy(e), this.apg(!1)
            }, this.Ffm = () => {
                var e = new SpringManorRewardQuestItem_1.SpringManorRewardQuestItem;
                return e.SetReceiveClickCallback(this.hpg), e.OnSkipClick = this.G4g, e
            }, this.G4g = e => {
                2 === e && this.CloseMe()
            }, this.hpg = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                    .RequestTaskRewardReceive(this.fVl, this.Og)
            }, this.I5t = () => {
                this.CloseMe()
            }, this.aFo = () => {
                var e = ModelManager_1.ModelManager.SpringManorModel?.GetActivityConfig()
                    .VisionSkinItemId;
                ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashCollectTabViewOnlyShow(e, !
                    0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UILayoutBase],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.aFo]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())), this.A4c = new SpringManorRewardBottomItem_1.SpringManorRewardBottomItem, e.push(
            this.A4c.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.zDn(), this.lpg(), this.wsc(), this.A4c?.Refresh(), this.fDm = this.GetText(7), this.spg =
            MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime")
    }
    OnBeforeHide() {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelPerformanceLimit(this.Info.Name)
    }
    OnTick(e) {
        var t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(ModelManager_1.ModelManager
            .SpringManorModel.ActivityData.EndShowTime, this.spg);
        this.fDm?.SetText(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SpringManorTaskUpdateNotify, this.Og)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SpringManorTaskUpdateNotify, this.Og)
    }
    zDn() {
        this.lqe.SetCloseCallBack(this.I5t), this.lqe?.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1
                .LIMIT_TIME_REWARD_HELP_ID)
        })
    }
    wsc() {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetLayoutBase(3), this.Hwn, this.GetItem(4)
            .GetOwner());
        var e = ModelManager_1.ModelManager.SpringManorModel.GetRewardTaskTabList();
        this.B7t.RefreshByData(e, () => {
            this.B7t?.GetLayoutItemByIndex(0)
                ?.SetToggleSelect(!0, !0)
        })
    }
    lpg() {
        this.npg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.Ffm,
            void 0)
    }
    apg(e = !0) {
        var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetRewardTaskListByTabId(this.fVl);
        t.sort((e, t) => {
            var e = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetRewardTaskData(e),
                t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetRewardTaskData(t),
                i = e.Status,
                t = t.Status;
            return i !== t ? i - t : e.Sort - e.Sort
        });
        let i = e ? void 0 : () => {
            this.npg?.ScrollToTop(0)
        };
        this.npg?.RefreshByData(t, i, !0)
    }
}
exports.SpringMonorRewardView = SpringMonorRewardView;
class TabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vua = -1, this.HEu = void 0, this.kqe = () => {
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
    Refresh(e, t, i) {
        this.vua = e;
        var r = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTabConfigById(e);
        this.GetText(0)
            ?.ShowTextNew(r.Name), this.GetItem(2)
            ?.SetUIActive(ModelManager_1.ModelManager.SpringManorModel.ActivityData.IsTabHasAnyClaimable(e))
    }
    SetTabClickCallback(e) {
        this.HEu = e
    }
    OnDeselected(e) {
        this.SetToggleSelect(!1, !1)
    }
    SetToggleSelect(e, t) {
        this.GetExtendToggle(1)
            ?.SetToggleStateForce(e ? 1 : 0, t)
    }
}
//# sourceMappingURL=SpringMonorRewardView.js.map
