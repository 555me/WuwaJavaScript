"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRecommendView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    ActivityRecommendItem_1 = require("./ActivityRecommendItem"),
    ActivityRecommendViewModel_1 = require("./ActivityRecommendViewModel");
class ActivityRecommendView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.HLn = void 0, this.lqe = void 0, this.Wjf = void 0, this.Qjf = void 0, this
            .sGe = () => {
                var e = new ActivityRecommendItem_1.ActivityRecommendItem;
                return e.SetViewModel(this.HLn), e
            }, this.xpt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.HLn = new ActivityRecommendViewModel_1.ActivityRecommendViewModel, this.Wjf =
            new ActivityRecommendItem_1.ActivityRecommendItem, this.Wjf.SetViewModel(this.HLn), await this.Wjf
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        super.OnStart(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetCloseCallBack(this.xpt), this.Qjf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2),
                this.sGe)
    }
    OnBeforeShow() {
        var e;
        super.OnBeforeShow(), this.HLn && (this.Wjf?.Refresh(this.HLn.GetMainQuestItemId(), !1, 0), e = this.HLn
            .GetRecommendIdList(), this.Qjf?.RefreshByData(e, void 0, !0), e = this.HLn
            .IsMainQuestAvailable(), this.GetItem(3)
            .SetUIActive(e))
    }
    OnBeforeDestroy() {
        this.lqe?.Destroy(), this.lqe = void 0
    }
}
exports.ActivityRecommendView = ActivityRecommendView;
//# sourceMappingURL=ActivityRecommendView.js.map
