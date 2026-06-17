"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveSmallTokenGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoguelikeAchieveSmallTokenGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnStart() {
        this.SetToggleInteractive(!1), this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(e, o, l) {
        var r = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueBuffConfig(e.ConfigId),
            e = {
                Type: 4,
                Data: e,
                IconPath: r.BuffIcon,
                QualityId: r.Quality
            };
        this.Apply(e)
    }
}
exports.RoguelikeAchieveSmallTokenGrid = RoguelikeAchieveSmallTokenGrid;
//# sourceMappingURL=RoguelikeAchieveSmallTokenGrid.js.map
