"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBattleInventoryData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
TrapDefenseBattleItemData_1 = require("./TrapDefenseBattleItemData");
class TrapDefenseBattleInventoryData
{

    constructor()
    {

        this.ItemMap = new Map
    }
    static Create()
    {

        var e = new TrapDefenseBattleInventoryData;
        return e.AU(), e
    }
    GetOwnItemTypeCount()
    {

        let e = 0;
        for (const t of this.ItemMap.values()) 0 < t.InventoryCount && e++;
        return e
    }
    AU()
    {

        for (const t of ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllTrapDefenseItem())
        {

            var e = TrapDefenseBattleItemData_1.TrapDefenseBattleItemData.Create(t);
            this.ItemMap.set(e.Config.Id, e)
        }
    }
    GetItemData(e)
    {

        return this.ItemMap.get(e)
    }
    UpdateItemData(e)
    {

        for (const a of e)
        {

            let e = this.ItemMap.get(a.v9n);
            var t;
            e || (t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseItemConfigById(a.v9n); e = TrapDefenseBattleItemData_1.TrapDefenseBattleItemData.Create(t); this.ItemMap.set(a.v9n, e)), e.UpdateByServerData(a.wed, a.Led)
        }
    }
}
exports.TrapDefenseBattleInventoryData = TrapDefenseBattleInventoryData;
//# sourceMappingURL=TrapDefenseBattleInventoryData.js.map
