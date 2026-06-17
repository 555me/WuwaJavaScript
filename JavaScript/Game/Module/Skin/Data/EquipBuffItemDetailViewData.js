"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EquipBuffItemDetailViewData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class EquipBuffItemDetailViewData
{

    constructor()
    {

        this.RoleSkinData = void 0;
        this.PreviewTitle = "";
        this.Description = "";
        this.TitleName = ""
    }
    LoadFromItemId(t)
    {

        t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(t);
        t && (this.TitleName = t.Name; this.Description = t.BgDescription)
    }
}
exports.EquipBuffItemDetailViewData = EquipBuffItemDetailViewData;
//# sourceMappingURL=EquipBuffItemDetailViewData.js.map
