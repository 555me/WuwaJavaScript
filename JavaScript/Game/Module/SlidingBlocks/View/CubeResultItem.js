"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CubeResultItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SettlementTargetItem_1 = require("./SettlementTargetItem");
class CubeResultItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t, i) {
        super(), this.Score = e, this.IsNewRecord = t, this.RewardList = i, this.H3e = void 0, this.QJC = [],
            this.$pt = void 0, this.W2e = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetText(1)
            ?.GetParentAsUIItem()
            ?.SetUIActive(!1);
        var e = this.GetText(0),
            t = this.GetItem(6),
            i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        switch (i.PlayMode) {
            case "Normal":
                t.SetUIActive(!1), e.SetUIActive(!1), this.GetItem(3)
                    ?.SetUIActive(!1), await this.jWt(i.PlayMode);
                break;
            case "Endless":
                t.SetUIActive(!0), e.SetUIActive(!0), e.SetText(this.Score.toString()), await this.jWt(i
                    .PlayMode), await this.COn()
        }
    }
    async jWt(e) {
        this.RewardList.length ? (this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this
            .W2e), await this.H3e.RefreshByDataAsync(this.RewardList)) : (this.GetHorizontalLayout(4)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!0), this.GetItem(8)
            ?.SetUIActive("Normal" === e))
    }
    async COn() {
        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        if (t.Targets && t.Targets.length) {
            var i = [],
                s = this.GetItem(3);
            for (let e = 0; e < t.Targets.length; e++) {
                var r, a = t.Targets[e],
                    a = new SettlementTargetItem_1.SettlementTargetItem(a);
                0 === e ? i.push(a.CreateThenShowByActorAsync(s.GetOwner())) : (r = LguiUtil_1.LguiUtil
                        .CopyItem(s, s.GetParentAsUIItem()), i.push(a.CreateThenShowByActorAsync(r.GetOwner()))
                        ), this.QJC.push(a)
            }
            await Promise.all(i)
        }
    }
    async OnShowAsyncImplementImplement() {
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Start", e)
    }
    OnAfterShow() {
        "Endless" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && this.GetText(1)
            ?.GetParentAsUIItem()
            ?.SetUIActive(this.IsNewRecord)
    }
}
exports.CubeResultItem = CubeResultItem;
//# sourceMappingURL=CubeResultItem.js.map
