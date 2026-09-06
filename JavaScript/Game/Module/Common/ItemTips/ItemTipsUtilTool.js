"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemTipsComponentUtilTool = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ItemDefines_1 = require("../../Item/Data/ItemDefines");
ItemDefine_1 = require("../../Item/ItemDefine");
ItemTipsDefine_1 = require("./ItemTipsDefine");
class ItemTipsComponentUtilTool
{
    static GetItemItemType(e)
    {
        var t = ItemTipsComponentUtilTool.OXs.get(e);
        if (t) return t;
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        if (void 0 !== t)
        {
            let e = ItemTipsComponentUtilTool.fxt.get(t);
            return e = e || 0
        }
    }
    static GetTipsDataById(e, t, i)
    {
        var n;
        o = this.GetItemItemType(e);
        o = ItemTipsComponentUtilTool.pxt[o];
        if (o) return (n = new ItemDefine_1.ItemTipsParam).ItemId = e;
        n.ItemUid = t || 0;
        n.ExtraParam = i, new o(n)
    }
    static GetTipsDataByPram(e)
    {
        var t = this.GetItemItemType(e.ItemId);
        t = ItemTipsComponentUtilTool.pxt[t];
        if (t) return new t(e)
    }
    static GetTipsUiType(e)
    {
        return ItemTipsComponentUtilTool.UDl[e]
    }
}(exports.ItemTipsComponentUtilTool = ItemTipsComponentUtilTool).pxt = {
    [0]: ItemTipsDefine_1.TipsMaterialData,
    1: ItemTipsDefine_1.TipsWeaponData,
    2: ItemTipsDefine_1.TipsVisionData,
    3: ItemTipsDefine_1.TipsCharacterData,
    4: ItemTipsDefine_1.TipsOverPowerData,
    5: ItemTipsDefine_1.TipsCardData,
    6: ItemTipsDefine_1.TipsHeadData,
    7: ItemTipsDefine_1.TipsAbyssDangoData,
    8: ItemTipsDefine_1.TipsHonamiStoryData,
    9: ItemTipsDefine_1.TipsFurnitureData,
    10: ItemTipsDefine_1.TipsRoleSkinData,
    11: ItemTipsDefine_1.TipsPinballItemData
};
ItemTipsComponentUtilTool.UDl = {
    [0]: "ItemTipsComponent",
    1: "ItemTipsComponent",
    2: "ItemTipsComponent",
    3: "ItemTipsComponent",
    4: "PowerTipsItem",
    5: "PersonalCardPreviewComponent",
    6: "PersonalHeadPreviewComponent",
    7: "ItemTipsComponent",
    8: "HonamiStoryTipsItem",
    9: "FurnitureTipsItem",
    10: "ItemTipsComponent",
    11: "PinballTipsItem"
};
ItemTipsComponentUtilTool.fxt = new Map([[3, 2], [2, 1], [1, 3], [6, 5], [13, 7], [17, 8], [26, 9], [11, 10], [32, 11], [31, 11]]);
ItemTipsComponentUtilTool.OXs = new Map([[ItemDefines_1.EItemId.OverPower, 4]]);
//# sourceMappingURL=ItemTipsUtilTool.js.map
