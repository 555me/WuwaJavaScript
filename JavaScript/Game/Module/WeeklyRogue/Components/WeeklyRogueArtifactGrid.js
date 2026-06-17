"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueArtifactGrid = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeeklyRogueArtifactGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnSelectedChange = void 0, this.TokenId = 0, this.N8e = () => {
            var t = 1 === this.GetExtendToggle(0)
                .GetToggleState();
            this.OnSelectedChange?.(this.TokenId, t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(t, e, i) {
        0 !== (this.TokenId = t) && (t = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(
            t)) && (this.SetTextureShowUntilLoaded(t.BuffIcon, this.GetTexture(1)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), t.BuffName))
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
    GetKey(t, e) {
        return this.TokenId
    }
}
exports.WeeklyRogueArtifactGrid = WeeklyRogueArtifactGrid;
//# sourceMappingURL=WeeklyRogueArtifactGrid.js.map
