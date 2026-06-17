"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelTargetPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    TrapDefenseLevelGoToPanel_1 = require("./TrapDefenseLevelGoToPanel"),
    TrapDefenseLevelRewardPanel_1 = require("./TrapDefenseLevelRewardPanel"),
    TrapDefenseLevelTargetItem_1 = require("./TrapDefenseLevelTargetItem"),
    TrapDefenseLevelWavePanel_1 = require("./TrapDefenseLevelWavePanel");
class TrapDefenseLevelTargetPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelData = void 0, this.LayoutTarget = void 0, this.PanelRewardInfo = void 0,
            this.PanelWaveInfo = void 0, this.PanelGoToInfo = void 0, this.CreateItemTarget = () =>
            new TrapDefenseLevelTargetItem_1.TrapDefenseLevelTargetItem
    }
    async Init(e) {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnBeforeCreate() {}
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = this.GetLayoutBase(0),
            a = this.GetItem(1)
            ?.GetOwner(),
            e = (this.LayoutTarget = new GenericLayout_1.GenericLayout(e, this.CreateItemTarget, a), this
                .GetItem(3)),
            a = (this.PanelRewardInfo = new TrapDefenseLevelRewardPanel_1.TrapDefenseLevelRewardPanel,
                await this.PanelRewardInfo.Init(e), this.GetItem(4)),
            e = (this.PanelWaveInfo = new TrapDefenseLevelWavePanel_1.TrapDefenseLevelWavePanel, await this
                .PanelWaveInfo.Init(a), this.GetItem(5));
        this.PanelGoToInfo = new TrapDefenseLevelGoToPanel_1.TrapDefenseLevelGoToPanel, await this.PanelGoToInfo
            .Init(e)
    }
    OnStart() {}
    OnBeforeShow() {}
    OnBeforeDestroy() {}
    UpdateData(e) {
        this.LevelData = e, this.LayoutTarget.RefreshByData(e.GetTargetInfoList()), this.PanelRewardInfo
            .UpdateData(e), this.PanelWaveInfo.UpdateData(e), this.PanelGoToInfo.UpdateData(e)
    }
}
exports.TrapDefenseLevelTargetPanel = TrapDefenseLevelTargetPanel;
//# sourceMappingURL=TrapDefenseLevelTargetPanel.js.map
