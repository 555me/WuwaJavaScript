"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipLimitTaskView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    RhythmShipTaskItem_1 = require("./RhythmShipTaskItem"),
    REFRESH_TIME = 500,
    REWARD_BUSINESS_CARD_ID = 80065017;
class RhythmShipLimitTaskView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.ubf = void 0, this.CF1 = "", this.u3e = 0, this.mEC =
    () => {
            this.iam()
        }, this.ISC = () => {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(REWARD_BUSINESS_CARD_ID)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.ISC]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipTaskRefresh, this.mEC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipTaskRefresh, this.mEC)
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.ubf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4),
        () => new RhythmShipTaskItem_1.RhythmShipTaskItem)
    }
    OnTick(e) {
        this.u3e > REFRESH_TIME && (this.sSt(), this.u3e = 0), this.u3e += e
    }
    OnStart() {
        this.CF1 = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("ActivityRemainingTime") ?? "",
            this.iam(), this.sSt()
    }
    iam() {
        var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskIdByTypeAndActivityId(Protocol_1
                .Aki.Protocol._eC.zx0, ModelManager_1.ModelManager.RhythmShipModel.ActivityId),
            e = ModelManager_1.ModelManager.RhythmShipModel.SortTaskItem(e, !0);
        this.ubf?.RefreshByData(e, void 0, !0)
    }
    sSt() {
        var e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        e ? (e.CheckIfInLimitTime() || this.CloseMe(), e = ModelManager_1.ModelManager.ActivityModel
            .GetRemainTimeText(e.EndRewardTime, this.CF1), this.GetText(3)
            .SetText(e ?? "")) : this.CloseMe()
    }
}
exports.RhythmShipLimitTaskView = RhythmShipLimitTaskView;
//# sourceMappingURL=RhythmShipLimitTaskView.js.map
