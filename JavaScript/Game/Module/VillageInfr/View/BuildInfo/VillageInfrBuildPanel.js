"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    VillageInfrBuildBottomPanel_1 = require("./VillageInfrBuildBottomPanel"),
    VillageInfrBuildInfoPanel_1 = require("./VillageInfrBuildInfoPanel");
class VillageInfrBuildPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.LSc = new VillageInfrBuildInfoPanel_1
            .VillageInfrBuildInfoPanel, this.yda = new VillageInfrBuildBottomPanel_1.VillageInfrBuildBottomPanel
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    PLr() {
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
    }
    eBn() {
        return 1 === this.tJl ? this.PLr()
            .Name : 2 === this.tJl ? "VillageInfr_Name" : ""
    }
    async OnBeforeStartAsync() {
        this.tPf(), await Promise.all([this.QVm(), this.Z7C()])
    }
    tPf() {
        var e = this.OpenParam;
        this.tJl = e.SelectType, this.r_u = e.SelectId
    }
    async QVm() {
        await this.LSc.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner(), this.OpenParam)
    }
    async Z7C() {
        await this.yda.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner(), this.OpenParam)
    }
    OnStart() {
        this.P5e(), this.e9C(), this.GetButton(0)
            .RootUIComp.SetUIActive(!1)
    }
    Refresh(e) {
        e && (this.OpenParam = e, this.tPf()), this.LSc.Refresh(e), this.yda.Refresh(e), this.e9C(), this.P5e()
    }
    P5e() {
        this.GetText(1)
            .ShowTextNew(this.eBn())
    }
    e9C() {
        1 === this.tJl ? this.GetSprite(2)
            .SetUIActive(ModelManager_1.ModelManager.VillageInfrModel.GetTraceTreeId() === this.r_u) : this
            .GetSprite(2)
            .SetUIActive(!1)
    }
    SetBottomBtnClickCb(e) {
        this.yda.SetBottomBtnClickCb(e)
    }
}
exports.VillageInfrBuildPanel = VillageInfrBuildPanel;
//# sourceMappingURL=VillageInfrBuildPanel.js.map
