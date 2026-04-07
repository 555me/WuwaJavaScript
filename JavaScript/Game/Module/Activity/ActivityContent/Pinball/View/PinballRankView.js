"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    PinballRankItem_1 = require("./PinballRankItem");
class PinballRankView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.qNC = void 0, this.lqe = void 0, this.OAg = void 0, this.GAg = void 0, this.Bqe = () => {
            return new PinballRankItem_1.PinballRankItem
        }, this.AMo = () => {
            this.CloseMe()
        }, this.dpt = () => {
            UiManager_1.UiManager.OpenView("HelpView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.qNC = this.OpenParam, await Promise.all([ActivityControllerHolder_1.ActivityControllerHolder.PinballController.RequestRankDataList(this.qNC), ActivityControllerHolder_1.ActivityControllerHolder.PinballController.RequestMyRankData(this.qNC)]), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo), this.lqe.SetHelpCallBack(this.dpt);
        var i = this.qNC.GetRankList(),
            e = this.qNC.GetMyRankData(),
            t = (this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2).GetOwner(), this.Bqe), []);
        t.push(this.OAg.RefreshByDataAsync(i)), this.GAg = new PinballRankItem_1.PinballRankItem, t.push(this.GAg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(t), e && (t = i.findIndex(i => i.IsMyRank), this.GAg.Refresh(e, !1, 0 <= t ? t : 0))
    }
}
exports.PinballRankView = PinballRankView;
//# sourceMappingURL=PinballRankView.js.map