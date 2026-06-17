"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityListPanel = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi"),
    ActivityListItem_1 = require("./ActivityListItem");
class ActivityListPanel extends WorldMapSecondaryUi_1.WorldMapSecondaryUi {
    constructor() {
        super(...arguments), this.zJa = new PopupCaptionItem_1.PopupCaptionItem, this.xqe = void 0, this.IRe =
            void 0, this.JSd = () => {
                ModelManager_1.ModelManager.WorldMapModel.UpdateActivityListItemData(!1), this.xqe
                    ?.RefreshByDataAsync(this.wja())
            }, this.x0m = () => {
                ModelManager_1.ModelManager.WorldMapModel.ActivityListData.forEach(e => {
                        e.OnLeftTimeRefreshCb(e)
                    }), ModelManager_1.ModelManager.WorldMapModel.ActivityListData.some(e => e.LeftTime <= 0) ?
                    (ModelManager_1.ModelManager.WorldMapModel.UpdateActivityListItemData(), this.xqe
                        ?.RefreshByDataAsync(this.wja())) : this.xqe?.GetScrollItemList()
                    .forEach(e => {
                        e.RefreshInfo()
                    })
            }
    }
    GetResourceId() {
        return "UiView_CyclesActivitiesAssistant"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), () =>
            new ActivityListItem_1.ActivityListItem), await Promise.all([this.xqe.RefreshByDataAsync(this
            .wja(), !0), this.zJa.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())])
    }
    OnStart() {
        this.zJa.SetCloseCallBack(this.Close), this.zJa.SetHelpBtnActive(!1)
    }
    OnShowWorldMapSecondaryUi() {
        this.IRe || (this.IRe = TimerSystem_1.GameplayTimerSystem.Forever(this.x0m, 1e3)), this.JSd()
    }
    OnBeforeHide() {
        this.IRe && (TimerSystem_1.GameplayTimerSystem.Remove(this.IRe), this.IRe = void 0)
    }
    wja() {
        return ModelManager_1.ModelManager.WorldMapModel.ActivityListData.map(e => ({
                Data: e,
                OnclickCb: this.JSd
            }))
            .filter(e => void 0 !== e)
    }
}
exports.ActivityListPanel = ActivityListPanel;
//# sourceMappingURL=ActivityListPanel.js.map
