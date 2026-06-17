"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelActiveTreeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleLevelActiveTreeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.umf = () => {
            var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType();
            UiManager_1.UiManager.OpenView("MotorcycleTechTreeDetailView", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.umf]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType(),
            e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
        this.SetTextureByPath(e.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
            e.Name)
    }
}
exports.MotorcycleLevelActiveTreeItem = MotorcycleLevelActiveTreeItem;
//# sourceMappingURL=MotorcycleLevelActiveTreeItem.js.map
