"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleProgressRewardView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballLevelInfoScoreItem_1 = require("../Level/PinballLevelInfoScoreItem");
class PinballSettleProgressRewardView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.e4 = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem,
            t = (this.e4.push(e), new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem),
            i = (this.e4.push(t), new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem);
        this.e4.push(i), await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner()), i.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner())])
    }
    ShowProgressRewardList(t, i, r) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), "Pinball_BattleSettlement_Score", t), this
            .GetSprite(1)
            ?.SetFillAmount(t < i[0] ? 0 : (t - i[0]) / (i[1] - i[0])), this.GetSprite(2)
            ?.SetFillAmount(t < i[1] ? 0 : (t - i[1]) / (i[2] - i[1]));
        for (let e = 0; e < this.e4.length; e++) {
            var s = {
                CurScore: t,
                ConfigScore: i[e],
                ConfigDropId: r[e]
            };
            this.e4[e].Refresh(s)
        }
    }
}
exports.PinballSettleProgressRewardView = PinballSettleProgressRewardView;
//# sourceMappingURL=PinballSettleProgressRewardView.js.map
