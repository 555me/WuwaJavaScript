"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureAtmosphereLevelItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SpringManorDefine_1 = require("../../../Activity/ActivityContent/SpringManor/SpringManorDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureAtmosphereLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.aFi = () => {
            UiManager_1.UiManager.OpenView("Spring26AtmosphereLevelView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.UISliderComponent],
            [6, UE.UIText],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.aFi]
        ]
    }
    Refresh(e) {
        this.Pe = e, this.$eg(), this.Nqe(), this.RefreshBg(this.Pe.Level)
    }
    $eg() {
        this.Pe && this.GetArtText(3)
            .SetText(this.Pe.Level.toString())
    }
    Nqe() {
        var e;
        this.Pe && ((e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetLevelConfigById(this.Pe.Level)) ? (
            e = MathUtils_1.MathUtils.Clamp((this.Pe.CurLevelAtmosphere - e.AtmosphereNeed) / e
                .AtmosphereNext, 0, 1), this.GetSlider(5)
            .SetValue(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                "Spring26_MainHud_PassProgress", this.Pe.CurLevelAtmosphere, this.Pe
                .CurLevelMaxAtmosphere)) : Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90,
            "获取不到等级配置！" + this.Pe.Level))
    }
    RefreshBg(e) {
        let i = 1;
        for (const r of SpringManorDefine_1.atmosphereLevelList) {
            if (e < r) break;
            i++
        }
        this.GetItem(0)
            ?.SetUIActive(1 === i), this.GetItem(1)
            ?.SetUIActive(2 === i), this.GetItem(2)
            ?.SetUIActive(3 === i)
    }
}
exports.FurnitureAtmosphereLevelItem = FurnitureAtmosphereLevelItem;
//# sourceMappingURL=FurnitureAtmosphereLevelItem.js.map
