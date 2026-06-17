"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRankView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    PinballRankData_1 = require("../Data/PinballRankData"),
    PinballRankItem_1 = require("./PinballRankItem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    PinballDefine_1 = require("../PinballDefine");
class PinballRankView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.d6C = void 0, this.lqe = void 0, this.OAg = void 0, this.GAg = void 0, this
            .Bqe = () => {
                return new PinballRankItem_1.PinballRankItem
            }, this.AMo = () => {
                this.CloseMe()
            }, this.dpt = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(PinballDefine_1
                    .PINBALL_TOWER_LEVEL_HELP)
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
        this.d6C = this.OpenParam, await ActivityControllerHolder_1.ActivityControllerHolder.PinballController
            .RequestRankDataList(this.d6C), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            this.lqe.SetCloseCallBack(this.AMo), this.lqe.SetHelpCallBack(this.dpt);
        var i = this.d6C.GetMyRankData(),
            e = (i && (this.d6C.ApplyLocalTowerRankFallbackToMyRank(i), this.d6C
                .TryFillMyRankFormationFromLocal(i)), i ?? new PinballRankData_1.PinballRankData(!0));
        i || (e.SetMyRankData(void 0), this.d6C.ApplyLocalTowerRankFallbackToMyRank(e), this.d6C
            .TryFillMyRankFormationFromLocal(e));
        let t = this.d6C.GetRankList();
        if (e.HasData && t.findIndex(i => i.IsMyRank) < 0) {
            (t = [...t, e])
            .sort((i, e) => i.TowerLevel !== e.TowerLevel ? e.TowerLevel - i.TowerLevel : i.CostTime - e
                .CostTime);
            for (let i = 0; i < t.length; i++) t[i].Ranking = i + 1
        }
        this.GAg = new PinballRankItem_1.PinballRankItem, await this.GAg.CreateThenShowByActorAsync(this
                .GetItem(3)
                .GetOwner()), 0 === t.length ? this.GetItem(1)
            ?.SetUIActive(!1) : (this.GetItem(1)
                ?.SetUIActive(!0), this.OAg = new LoopScrollView_1.LoopScrollView(this
                    .GetLoopScrollViewComponent(1), this.GetItem(2)
                    .GetOwner(), this.Bqe), await this.OAg.RefreshByDataAsync(t));
        i = t.findIndex(i => i.IsMyRank);
        this.GAg.Refresh(e, !1, 0 <= i ? i : 0)
    }
}
exports.PinballRankView = PinballRankView;
//# sourceMappingURL=PinballRankView.js.map
