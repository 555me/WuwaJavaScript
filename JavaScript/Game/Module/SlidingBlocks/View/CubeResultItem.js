"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CubeResultItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SettlementTargetItem_1 = require("./SettlementTargetItem");
class CubeResultItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t, i) {
        super(), this.Score = e, this.IsNewRecord = t, this.RewardList = i, this.H3e = void 0, this.BWC = [], this.W2e = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetText(1)?.GetParentAsUIItem()?.SetUIActive(!1);
        var e = this.GetText(0);
        switch (ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode) {
            case "Normal":
                e.SetUIActive(!1);
                break;
            case "Endless":
                e.SetUIActive(!0), e.SetText(this.Score.toString()), await this.jWt(), await this.COn()
        }
    }
    async jWt() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.W2e), await this.H3e.RefreshByDataAsync(this.RewardList)
    }
    async COn() {
        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        if (t.Targets && t.Targets.length) {
            var i = [],
                a = this.GetItem(3);
            for (let e = 0; e < t.Targets.length; e++) {
                var r, s = t.Targets[e],
                    s = new SettlementTargetItem_1.SettlementTargetItem(s);
                0 === e ? i.push(s.CreateThenShowByActorAsync(a.GetOwner())) : (r = LguiUtil_1.LguiUtil.CopyItem(a, a.GetParentAsUIItem()), i.push(s.CreateThenShowByActorAsync(r.GetOwner()))), this.BWC.push(s)
            }
            await Promise.all(i)
        }
    }
    OnAfterShow() {
        "Endless" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && this.GetText(1)?.GetParentAsUIItem()?.SetUIActive(this.IsNewRecord)
    }
}
exports.CubeResultItem = CubeResultItem;
//# sourceMappingURL=CubeResultItem.js.map