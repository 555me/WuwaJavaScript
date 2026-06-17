"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildFinishTipView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class VillageInfrBuildFinishTipView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.D1c = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.D1c]
        ]
    }
    OnStart() {
        var i, e = this.OpenParam;
        1 === e.SelectType ? (i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(e.SelectId),
            this.GetText(0)
            .ShowTextNew("VillageInfr_TreeTips_Finish1"), this.GetText(1)
            .ShowTextNew(i.Name), this.GetText(2)
            .ShowTextNew("VillageInfr_TreeTips_Finish2")) : (i = e.SelectId, e = ConfigManager_1
            .ConfigManager.VillageInfrConfig.GetInfrLevel(i), this.GetText(0)
            .ShowTextNew("VillageInfr_VillageTips_Upgrade"), this.GetText(1)
            .ShowTextNew(e.Name), i >= ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel() ? (
                this.GetText(2)
                .ShowTextNew("VillageInfr_VillageTips_Highest"), this.GetText(2)
                .SetChangeColor(!0, this.GetText(2)
                    .changeColor)) : this.GetText(2)
            .ShowTextNew("VillageInfr_VillageTips_Continue"))
    }
}
exports.VillageInfrBuildFinishTipView = VillageInfrBuildFinishTipView;
//# sourceMappingURL=VillageInfrBuildFinishTipView.js.map
