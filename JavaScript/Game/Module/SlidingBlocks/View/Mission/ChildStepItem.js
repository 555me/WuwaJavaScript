"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChildStepItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class ChildStepItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(), this.SPe = void 0, this.kWC = void 0, this.Jkt = 0, this.Fct = void 0, this.QSa = !1, this.rvo = 0, this.GWC = 0, this.Fct = UE.Color.FromHex("C9F797FF")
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
        await super.OnBeforeStartAsync(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetText(1)?.SetUIActive(!1), this.GetSprite(2)?.SetUIActive(!1), this.InitByOpenParam(this.OpenParam)
    }
    OnBeforeShow() {
        var e = this.GetText(0);
        !this.kWC || StringUtils_1.StringUtils.IsBlank(this.kWC) ? e.SetUIActive(!1) : (e.SetUIActive(!0), e.ShowTextNew(this.kWC))
    }
    OnAfterShow() {
        "Endless" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && 0 <= ModelManager_1.ModelManager.SlidingBlocksModel.GameData.ServerData.HistoryReceivedRewardIds.indexOf(this.Jkt) && this.OWC()
    }
    OnTick(e) {
        this.FWC()
    }
    InitByOpenParam(e) {
        e && (this.SetTextKey(e.DescribeTextKey), this.rvo = e.Score, this.Jkt = e.RewardId)
    }
    SetTextKey(e) {
        this.kWC = e
    }
    async OWC() {
        var e, s = this.GetText(0);
        !this.kWC || StringUtils_1.StringUtils.IsBlank(this.kWC) ? s.SetUIActive(!1) : (e = new CustomPromise_1.CustomPromise, this.GetSprite(2)?.SetUIActive(!0), await this.SPe.PlaySequenceAsync("Success", e), s.SetColor(this.Fct), this.QSa = !0)
    }
    FWC() {
        var e = this.SPe.GetCurrentStopPromise("Success");
        if (!this.QSa && !e?.IsPending()) {
            var s = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
            switch (s.PlayMode) {
                case "Normal":
                    s.Time <= 0 && this.OWC();
                    break;
                case "Endless":
                    var i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Score;
                    i >= this.rvo && this.GWC < this.rvo && this.OWC(), this.GWC = i
            }
        }
    }
}
exports.ChildStepItem = ChildStepItem;
//# sourceMappingURL=ChildStepItem.js.map