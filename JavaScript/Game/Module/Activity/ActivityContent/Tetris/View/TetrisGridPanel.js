"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGridPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class TetrisGridPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e, s) {
        super(), this.Row = 0, this.Column = 0, this.Row = e ?? 0, this.Column = s ?? 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIItem]
        ]
    }
    Refresh(e) {
        var s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e.ColorId);
        this.GetSprite(1)
            .SetUIActive(!0), this.SetSpriteByPath(0 === e.GemType ? s.IconPath : s.GemPath, this.GetSprite(1),
                !1), this.SetSpriteByPath(s.BgPath, this.GetSprite(0), !1)
    }
}
exports.TetrisGridPanel = TetrisGridPanel;
//# sourceMappingURL=TetrisGridPanel.js.map
