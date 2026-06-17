"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdBuffStrengthenView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    TrapDefenseBdBuffSelectBdItem_1 = require("./TrapDefenseBdBuffSelectBdItem"),
    TrapDefenseBdSumBuffDescPanel_1 = require("./TrapDefenseBdSumBuffDescPanel");
class TrapDefenseBdBuffStrengthenView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PanelBdBuffDescLeft = void 0, this.PanelBdBuffDescRight = void 0, this
            .BdBuffData = void 0, this.BdProgressItem = void 0, this.OnClickBtnClose = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickBtnClose]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.BdBuffData = ModelManager_1.ModelManager.TrapDefenseModel
            ?.RougeModeData.LastGetBdBuffData;
        var e = this.GetItem(1),
            e = (this.PanelBdBuffDescLeft = new TrapDefenseBdSumBuffDescPanel_1.TrapDefenseBdSumBuffDescPanel,
                await this.PanelBdBuffDescLeft.Init(e), this.GetItem(3)),
            e = (this.PanelBdBuffDescRight = new TrapDefenseBdSumBuffDescPanel_1.TrapDefenseBdSumBuffDescPanel,
                await this.PanelBdBuffDescRight.Init(e), this.GetItem(4));
        this.BdProgressItem = new TrapDefenseBdBuffSelectBdItem_1.TrapDefenseBdBuffSelectBdItem, await this
            .BdProgressItem.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnStart() {}
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeShow() {
        this.UpdateData()
    }
    OnBeforeDestroy() {}
    OnAfterDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel?.BdBuffSelectProcessFinish()
    }
    UpdateData() {
        this.BdBuffData && (this.PanelBdBuffDescLeft.SetActive(!0), this.PanelBdBuffDescRight.SetActive(!0),
            this.PanelBdBuffDescLeft.UpdateDataStrengthenModeBefore(this.BdBuffData), this
            .PanelBdBuffDescRight.UpdateDataStrengthenModeAfter(this.BdBuffData), this.VHu())
    }
    VHu() {
        var e = this.BdBuffData.GetBelongBdData(),
            t = !e.IsZeroBdType();
        this.BdProgressItem.SetActive(t), t && (ModelManager_1.ModelManager.TrapDefenseModel?.RougeModeData
            .IsCheckBdProgress ? this.BdProgressItem.RefreshCheckProgress(e) : this.BdProgressItem
            .RefreshItem(e))
    }
    OnAfterPlayStartSequence() {
        this.CheckBdUpStageEffect()
    }
    async CheckBdUpStageEffect() {
        ModelManager_1.ModelManager.TrapDefenseModel?.RougeModeData.IsCheckBdProgress && (UiLayer_1.UiLayer
            .SetShowNormalMaskLayer(!0), this.BdBuffData.GetBelongBdData()
            .IsZeroBdType() || await this.BdProgressItem.CheckPlayUpStageEffect(), UiLayer_1.UiLayer
            .SetShowNormalMaskLayer(!1))
    }
}
exports.TrapDefenseBdBuffStrengthenView = TrapDefenseBdBuffStrengthenView;
//# sourceMappingURL=TrapDefenseBdBuffStrengthenView.js.map
