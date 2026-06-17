"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrTaskMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrTaskBottomPanel_1 = require("./VillageInfrTaskBottomPanel"),
    VillageTaskItem_1 = require("./VillageTaskItem");
class VillageInfrTaskMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.yda =
            new VillageInfrTaskBottomPanel_1.VillageInfrTaskBottomPanel, this.OOe = void 0, this.h9C = () => {
                this._Xa(), this.Clo()
            }, this.g9C = () => {
                this._Xa(), this.Clo()
            }, this.p5t = () => {
                var e = ModelManager_1.ModelManager.VillageInfrModel.GetActivityTaskDataList()
                    .filter(e => e.CanReceive())
                    .map(e => e.ConfigId);
                0 < e.length && VillageInfrController_1.VillageInfrController.RequestInfrV2TaskReward(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.h9C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrScoreRewardDataUpdate, this.g9C)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate, this.h9C),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrScoreRewardDataUpdate, this
                .g9C)
    }
    async OnBeforeStartAsync() {
        this.pHm(), await Promise.all([this.e7a(), this.Z7C()])
    }
    async e7a() {
        await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    async Z7C() {
        await this.yda.CreateThenShowByActorAsync(this.GetItem(7)
            .GetOwner())
    }
    pHm() {
        this.OOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => {
            var e = new VillageTaskItem_1.VillageTaskItem;
            return e.SetOnClickConfirm(this.p5t), e
        })
    }
    OnStart() {
        this._Xa()
    }
    _Xa() {
        var e = ModelManager_1.ModelManager.VillageInfrModel.GetActivityTaskDataList();
        this.OOe.RefreshByData(e, void 0, !0)
    }
    Clo() {
        this.yda.Refresh()
    }
}
exports.VillageInfrTaskMainView = VillageInfrTaskMainView;
//# sourceMappingURL=VillageInfrTaskMainView.js.map
