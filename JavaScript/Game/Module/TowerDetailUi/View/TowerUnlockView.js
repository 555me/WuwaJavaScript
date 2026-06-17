"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerUnlockView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    TowerData_1 = require("../TowerData");
class TowerUnlockView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mRo = !1, this.Vgt = () => {
            this.mRo && this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Vgt]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        e === TowerData_1.OVERLOCK_RISK_DIFFICULTY ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
            "PrefabTextItem_2260577568_Text") : (e = ConfigManager_1.ConfigManager.TowerClimbConfig
            .GetNewTowerDifficultTitle(e), this.GetText(1)
            ?.SetText(e))
    }
    OnAfterPlayStartSequence() {
        this.mRo = !0
    }
}
exports.TowerUnlockView = TowerUnlockView;
//# sourceMappingURL=TowerUnlockView.js.map
