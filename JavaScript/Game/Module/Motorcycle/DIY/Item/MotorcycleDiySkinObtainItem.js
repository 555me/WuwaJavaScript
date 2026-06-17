"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiySkinObtainItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager");
class MotorcycleDiySkinObtainItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Uou = 0, this.pw0 = () => {
            this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.pw0]
        ]
    }
    Refresh(e) {
        var i, t, s;
        e.length <= 0 || (i = this.GetItem(1), t = this.GetItem(2), e = e[0], (s = ConfigManager_1.ConfigManager
                .SkipInterfaceConfig.GetAccessPathConfig(e)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(3), s.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s
                .Description), s = s.SkipName, i.SetUIActive(-1 !== s), t.SetUIActive(-1 === s)), this.Uou =
            e)
    }
}
exports.MotorcycleDiySkinObtainItem = MotorcycleDiySkinObtainItem;
//# sourceMappingURL=MotorcycleDiySkinObtainItem.js.map
