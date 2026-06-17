"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightGridMediumItemGrid = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    MediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/MediumItemGrid");
class MotorFightGridMediumItemGrid extends MediumItemGrid_1.MediumItemGrid {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnClickCallBack = t => {}, this.kqe = () => {
            this.Data.ReadItemRedDot(), this.SetNewVisible(!1), this.OnClickCallBack(this.Data), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("MotorFightActivity", 71, "摩托战斗藏品界面点击了物品", ["itemId", this
                    .Data.Id
                ])
        }
    }
    OnStart() {
        this.GetItemGridExtendToggle()
            .bLockStateOnSelect = !0, this.BindOnExtendToggleStateChanged(this.kqe), this.SetUseFixedAsync(!0)
    }
    Refresh(t) {
        t = {
            Type: 4,
            Data: this.Data = t,
            QualityIcon: ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightQuality(t.Quality)
                .SmallGridBg,
            IconPath: t.Icon,
            BottomTextId: t.Name,
            IsLockVisible: !t.IsUnLock,
            IsDisable: !t.IsUnLock,
            IsNewVisible: t.HasItemRedDot
        };
        this.Apply(t)
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetItemGridExtendToggle()
            .SetToggleState(t)
    }
}
exports.MotorFightGridMediumItemGrid = MotorFightGridMediumItemGrid;
//# sourceMappingURL=MotorFightGridMediumItemGrid.js.map
