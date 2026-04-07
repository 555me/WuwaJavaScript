"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChildStepItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class ChildStepItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(), this.SPe = void 0, this.kWC = void 0, this.Jkt = 0, this.Oct = void 0, this.Fct = void 0, this.qWC = !1, this.QSa = !1, this.rvo = 0, this.GWC = 0, this.Oct = UE.Color.FromHex("ECE5D8FF"), this.Fct = UE.Color.FromHex("C9F797FF")
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.GetText(1)?.SetUIActive(!1), this.GetSprite(2)?.SetUIActive(!1), this.InitByOpenParam(this.OpenParam)
    }
    OnBeforeShow() {
        var i = this.GetText(0);
        !this.kWC || StringUtils_1.StringUtils.IsBlank(this.kWC) ? i.SetUIActive(!1) : (i.SetUIActive(!0), i.ShowTextNew(this.kWC))
    }
    OnAfterShow() {
        this.OWC()
    }
    OnTick(i) {
        this.FWC()
    }
    InitByOpenParam(i) {
        i && (this.SetTextKey(i.DescribeTextKey), this.rvo = i.Score, this.Jkt = i.RewardId)
    }
    SetTextKey(i) {
        this.kWC = i
    }
    async OWC() {
        var i, s = this.GetText(0);
        !this.kWC || StringUtils_1.StringUtils.IsBlank(this.kWC) ? s.SetUIActive(!1) : (this.qWC = !0, i = new CustomPromise_1.CustomPromise, !this.Jkt || 0 <= ModelManager_1.ModelManager.SlidingBlocksModel.GameData.ServerData.HistoryReceivedRewardIds.indexOf(this.Jkt) ? (await this.SPe.PlaySequenceAsync("Success", i), s.SetColor(this.Fct), this.QSa = !0) : s.SetColor(this.Oct), this.qWC = !1)
    }
    FWC() {
        var i;
        this.QSa || this.qWC || void 0 !== (i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Score) && (i >= this.rvo && this.GWC < this.rvo && this.OWC(), this.GWC = i)
    }
}
exports.ChildStepItem = ChildStepItem;
//# sourceMappingURL=ChildStepItem.js.map