"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectMaterialListItem = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil");
class RoleDevelopProjectMaterialListItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnRefresh(e, o, r) {
        var l, t;
        RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId) ? (this.SetIconByPath(ConfigManager_1
                .ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
                .UnknownItemIcon), this.SetToggleInteractive(!1), this.SetBottomTextVisible(!1), this
            .SetQuality(void 0)) : (l = (t = ModelManager_1.ModelManager.InventoryModel
                .GetItemCountByConfigId(e.ItemId) ?? 0) >= e.Count ? CommonDefine_1
            .MATERIAL_ENOUGHT_TEXT_PATTERN : CommonDefine_1.MATERIAL_NOT_ENOUGHT_TEXT_PATTERN, l =
            StringUtils_1.StringUtils.Format(l, t.toString(), e.Count.toString()), t = {
                Type: 4,
                ItemConfigId: e.ItemId,
                BottomText: l,
                Data: e
            }, this.Apply(t), this.SetToggleInteractive(!0))
    }
    OnExtendToggleClicked() {
        var e = this.Data;
        e && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.ItemId)
    }
    OnCanExecuteChange() {
        return !1
    }
}
exports.RoleDevelopProjectMaterialListItem = RoleDevelopProjectMaterialListItem;
//# sourceMappingURL=RoleDevelopProjectMaterialListItem.js.map
