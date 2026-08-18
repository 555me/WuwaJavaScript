"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeaponSkinPreviewGridItem = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
LoopScrollSmallItemGrid_1 = require("../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class WeaponSkinPreviewGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    OnSelected(e)
    {
        e && this.SetSelected(!0, !0)
    }
    OnDeselected(e)
    {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, i, o)
    {
        e = {
            Type: 4,
            Data: this.Data = e,
            IconPath: e.IsEmptyData ? ConfigManager_1.ConfigManager.SkinConfig.GetDefaultWeaponSkinIconPath() : void 0,
            ItemConfigId: e.IsEmptyData ? void 0 : e.SkinId,
            IsNewVisible: !1
        };
        this.Apply(e);
        this.SetSelected(i)
    }
}
exports.WeaponSkinPreviewGridItem = WeaponSkinPreviewGridItem;
//# sourceMappingURL=WeaponSkinPreviewGridItem.js.map
