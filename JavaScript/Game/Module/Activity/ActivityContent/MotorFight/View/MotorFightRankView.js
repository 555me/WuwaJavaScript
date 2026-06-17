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
        super(...arguments), this.mcg = void 0, this.lqe = void 0, this.OAg = void 0, this.GAg = void 0, this
            .Bqe = () => {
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
        this.mcg = this.OpenParam, await Promise.all([ActivityControllerHolder_1.ActivityControllerHolder
            .MotorFightController.RequestRankDataList(), ActivityControllerHolder_1
            .ActivityControllerHolder.MotorFightController.RequestMyRankData()
        ]), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
            this.AMo), this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1),
            this.GetItem(2)
            .GetOwner(), this.Bqe);
        var t = [],
            i = this.mcg.GetRankList(),
            t = (t.push(this.OAg.RefreshByDataAsync(i)), this.GAg = new MotorFightRankItem_1.MotorFightRankItem,
                t.push(this.GAg.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), await Promise.all(t), i.findIndex(t => !0 === t.IsMyRank));
        this.GAg.Refresh(this.mcg.MyRankData, !1, t)
    }
}
exports.MotorFightRankView = MotorFightRankView;
//# sourceMappingURL=MotorFightRankView.js.map
