"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FlagChallengeRewardItem_1 = require("./FlagChallengeRewardItem");
class FlagChallengeRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.LOe = 0, this.zJa = void 0, this.T8e = void 0, this.TYe = void 0, this.CNe =
            void 0, this.i0C = "", this.V2i = () => {
                this.CloseMe()
            }, this.rOe = () => {
                var e = new FlagChallengeRewardItem_1.FlagChallengeRewardItem;
                return e.SetReceiveCallback(this.lwg), e
            }, this.JGn = () => {
                var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRewardHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.lwg = e => {
                var i = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
                    .GetCanReceiveTaskIdList();
                ControllerHolder_1.ControllerHolder.FlagChallengeController.RequestFlagChallengeReward(this.LOe,
                    i)
            }, this.Ymf = e => {
                e === this.LOe && this.Esi()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.LOe = this.OpenParam, this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.zJa
            .SetCloseCallBack(this.V2i);
        ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRewardHelpId() ? (this.zJa.SetHelpBtnActive(!0),
            this.zJa.SetHelpCallBack(this.JGn)) : this.zJa.SetHelpBtnActive(!1);
        var e = this.GetScrollViewWithScrollbar(1),
            i = this.GetItem(2)
            .GetOwner();
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.rOe, i), this.Esi(), this.TYe = this
            .GetText(3), this.CNe = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe), this
            .i0C = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.tEC()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate, this.Ymf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate, this.Ymf)
    }
    OnTick(e) {
        this.tEC()
    }
    tEC() {
        var e;
        this.TYe && this.CNe && (e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe
            .EndShowTime, this.i0C), this.TYe.SetText(e))
    }
    Esi() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .GetTaskDataList();
        this.T8e.RefreshByData(e, void 0, !0)
    }
}
exports.FlagChallengeRewardView = FlagChallengeRewardView;
//# sourceMappingURL=FlagChallengeRewardView.js.map
