"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightRankView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    MotorFightRankItem_1 = require("./Item/MotorFightRankItem");
class MotorFightRankView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dcg = void 0, this.lqe = void 0, this.DAg = void 0, this.UAg = void 0, this.Bqe = () => {
            return new MotorFightRankItem_1.MotorFightRankItem
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.dcg = this.OpenParam, await Promise.all([ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestRankDataList(), ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestMyRankData()]), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo), this.DAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2).GetOwner(), this.Bqe);
        var t = [],
            i = this.dcg.GetRankList(),
            t = (t.push(this.DAg.RefreshByDataAsync(i)), this.UAg = new MotorFightRankItem_1.MotorFightRankItem, t.push(this.UAg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(t), i.findIndex(t => !0 === t.IsMyRank));
        this.UAg.Refresh(this.dcg.MyRankData, !1, t)
    }
}
exports.MotorFightRankView = MotorFightRankView;
//# sourceMappingURL=MotorFightRankView.js.map