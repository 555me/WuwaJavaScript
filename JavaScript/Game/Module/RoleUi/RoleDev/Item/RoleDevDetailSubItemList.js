"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevDetailSubItemList = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoleDevDetailSubItemList extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.$8i = void 0
    }
    OnStart() {}
    OnRefresh(e, t, r) {
        this.$8i = e, this.SetSelected(t), this.Hhd(e)
    }
    Refresh(e) {
        this.OnRefresh(e, !1, 0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    Hhd(e) {
        this.SetSelectVisible(!1), this.SetExtendToggleEnable(!1);
        var t, r = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig();
        e.ItemId === r?.UnknownItemId ? (this.SetIconByPath(r?.UnknownItemIcon ?? ""), this
            .SetToggleInteractive(!1), this.SetBottomTextVisible(!1), this.SetQuality(void 0)) : (t = (r =
                ModelManager_1.ModelManager?.InventoryModel?.GetItemCountByConfigId(e.ItemId) ?? 0) >= e
            .RequiredCount ? CommonDefine_1.MATERIAL_ENOUGHT_TEXT_PATTERN : CommonDefine_1
            .MATERIAL_NOT_ENOUGHT_TEXT_PATTERN, t = StringUtils_1.StringUtils.Format(t, r.toString(), e
                .RequiredCount.toString()), r = {
                Type: 4,
                ItemConfigId: e.ItemId,
                BottomText: t,
                Data: e
            }, this.Apply(r), this.SetToggleInteractive(!0))
    }
    static CreateMaterialData(e, t) {
        return {
            ItemId: e,
            RequiredCount: t
        }
    }
    OnExtendToggleClicked() {
        var e = this.$8i;
        e && e.ItemId !== ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
            ?.UnknownItemId && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.ItemId)
    }
    OnCanExecuteChange() {
        return !1
    }
}
exports.RoleDevDetailSubItemList = RoleDevDetailSubItemList;
//# sourceMappingURL=RoleDevDetailSubItemList.js.map
