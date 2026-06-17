"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayDropItemView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class DropCatchGameplayDropItemView extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UINiagara],
            [2, UE.UINiagara],
            [3, UE.UINiagara],
            [4, UE.UINiagara]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            i = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(e);
        i ? (StringUtils_1.StringUtils.IsEmpty(i.Icon) || this.TrySetSpriteByPath(i.Icon, this.GetSprite(0), !
            0), this.GEC(i.NiagaraType)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87,
            "找不到掉落物配置", ["itemId", e])
    }
    GEC(e) {
        this.GetUiNiagara(1)
            .SetUIActive(0 === e), this.GetUiNiagara(2)
            .SetUIActive(1 === e), this.GetUiNiagara(3)
            .SetUIActive(2 === e), this.GetUiNiagara(4)
            .SetUIActive(3 === e)
    }
}
exports.DropCatchGameplayDropItemView = DropCatchGameplayDropItemView;
//# sourceMappingURL=DropCatchGameplayDropItemView.js.map
