"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureSlotDataBase = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class FurnitureSlotDataBase
{

    constructor()
    {

        this.PlacedFurnitureConfigId = 0;
        this.SlotTagId = 0;
        this.ExcludedFurnitureIds = []
    }
    DeepCopy(t)
    {

        this.PlacedFurnitureConfigId = t.PlacedFurnitureConfigId;
        this.SlotTagId = t.SlotTagId;
        this.ExcludedFurnitureIds = t.ExcludedFurnitureIds.slice()
    }
    Compare(e)
    {

        if (this.PlacedFurnitureConfigId !== e.PlacedFurnitureConfigId) return !1;
        if (this.SlotTagId !== e.SlotTagId) return !1;
        if (this.ExcludedFurnitureIds.length !== e.ExcludedFurnitureIds.length) return !1;
        for (let t = 0; t < this.ExcludedFurnitureIds.length; t++)
            if (this.ExcludedFurnitureIds[t] !== e.ExcludedFurnitureIds[t]) return !1;
        return !0
    }
    GetPlacedFurnitureConfigId()
    {

        return this.PlacedFurnitureConfigId
    }
    GetSlotTagId()
    {

        return this.SlotTagId
    }
    GetExcludedFurnitureIds()
    {

        return this.ExcludedFurnitureIds
    }
    CheckCanPlace(t)
    {

        t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(t);
        return !!t && this.CheckCanPlaceByConfig(t)
    }
    CheckCanPlaceByConfig(t)
    {

        const e = t.Id;
        return -1 === this.ExcludedFurnitureIds.findIndex(t => t === e) && t.TagId === this.SlotTagId
    }
    IsPlaced()
    {

        return 0 !== this.PlacedFurnitureConfigId
    }
}
exports.FurnitureSlotDataBase = FurnitureSlotDataBase;
//# sourceMappingURL=FurnitureSlotDataBase.js.map
