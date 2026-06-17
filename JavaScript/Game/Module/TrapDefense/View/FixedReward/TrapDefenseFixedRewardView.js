"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseFixedRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseRewardItem_1 = require("../Reward/TrapDefenseRewardItem");
class TrapDefenseFixedRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ViewModel = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelFixedReward,
            this.PopupCaption = void 0, this.ScrollFixedReward = void 0, this.OnBtnHelp = () => {
                var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetHelpIdFixedReward();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.OnBtnClose = () => {
                this.CloseMe()
            }, this.CreateItemReward = () => {
                var e = new TrapDefenseRewardItem_1.TrapDefenseRewardItem;
                return e.OnClaimRewardCallback = this.yJc, e
            }, this.EventTrapDefenseRewardUpdate = () => {
                this.UpdateData()
            }, this.yJc = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.RewardData.RequestFixedReward()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(0)), this.PopupCaption.SetCloseCallBack(this.OnBtnClose), this.PopupCaption
            .SetHelpBtnActive(!0), this.PopupCaption.SetHelpCallBack(this.OnBtnHelp);
        var e = this.GetScrollViewWithScrollbar(1),
            t = this.GetItem(2)
            .GetOwner();
        this.ScrollFixedReward = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.CreateItemReward, t)
    }
    OnStart() {
        this.UpdateData()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseRewardUpdate, this
            .EventTrapDefenseRewardUpdate)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseRewardUpdate, this
            .EventTrapDefenseRewardUpdate)
    }
    OnBeforeShow() {}
    OnBeforeDestroy() {}
    UpdateData() {
        this.ScrollFixedReward.RefreshByData(this.ViewModel.GetFixedRewardDataList(), void 0, !0)
    }
}
exports.TrapDefenseFixedRewardView = TrapDefenseFixedRewardView;
//# sourceMappingURL=TrapDefenseFixedRewardView.js.map
