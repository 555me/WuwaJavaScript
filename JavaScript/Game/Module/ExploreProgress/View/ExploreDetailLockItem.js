"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ExploreDetailLockItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ExploreDetailLockItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FSd = 0, this.Pkc = () => {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(this.FSd);
            e?.GameplayLockJumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.GameplayLockJumpId)
        }
    }
    get MarkId() {
        return this.FSd
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.Pkc]
        ]
    }
    RefreshExternalByData(e) {
        this.FSd = e, this.RootItem.SetUIActive(!0);
        var e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(this.FSd),
            i = this.GetText(1);
        e.GameplayLockText ? (i?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.GameplayLockText)) :
            i?.SetUIActive(!1)
    }
    Reset(e) {
        this.FSd = e ?? 0, this.RootItem.SetUIActive(!1)
    }
}
exports.ExploreDetailLockItem = ExploreDetailLockItem;
//# sourceMappingURL=ExploreDetailLockItem.js.map
