"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffAnomalyMarkItem = void 0;
const LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SheriffAnomalyMarkItemView_1 = require("../MarkItemView/SheriffAnomalyMarkItemView"),
    ConfigMarkItem_1 = require("./ConfigMarkItem");
class SheriffAnomalyMarkItem extends ConfigMarkItem_1.ConfigMarkItem {
    constructor(e, r, a, o, t, i = 1) {
        super(e, r, a, o, t, i), this.InnerView = void 0
    }
    GetMarkItemViewType() {
        return 33
    }
    CreateView() {
        return new SheriffAnomalyMarkItemView_1.SheriffAnomalyMarkItemView(this)
    }
    CheckCanShowView() {
        return ModelManager_1.ModelManager.MapModel.IsExtraUiMarkType(this.MapType, this.MarkType)
    }
    CheckCanShowViewInExtraUi() {
        var e = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigByMarkId(this.MarkId),
            e = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(e.Id);
        return 0 !== e.State && (5 !== e.State || !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.SheriffHideCompletedMarkItem, !1))
    }
    IsTracking() {
        return !ModelManager_1.ModelManager.MapModel.IsExtraUiMarkType(this.MapType, this.MarkType) && super
            .IsTracking()
    }
}
exports.SheriffAnomalyMarkItem = SheriffAnomalyMarkItem;
//# sourceMappingURL=SheriffAnomalyMarkItem.js.map
