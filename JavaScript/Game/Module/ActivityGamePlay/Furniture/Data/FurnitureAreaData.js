"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureAreaData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
FurnitureSceneSlotData_1 = require("./FurnitureSceneSlotData");
class FurnitureAreaData
{

    constructor()
    {

        this.L9e = 0;
        this._Ui = 0;
        this.Atmosphere = 0;
        this.MaxAtmosphere = 0;
        this.SceneSlotDataMap = new Map;
        this.FurnitureUseCountMap = new Map;
        this.UsePreset = !1
    }
    DeepCopy(t)
    {

        this.L9e = t.L9e;
        this._Ui = t._Ui;
        this.Atmosphere = t.Atmosphere;
        this.MaxAtmosphere = t.MaxAtmosphere;
        this.SceneSlotDataMap.clear();
        for (var [e, r] of t.SceneSlotDataMap)
        {

            var i = new FurnitureSceneSlotData_1.FurnitureSceneSlotData;
            i.DeepCopy(r);
            this.SceneSlotDataMap.set(e, i)
        }
        this.FurnitureUseCountMap.clear();
        for (var [s, a] of t.FurnitureUseCountMap) this.FurnitureUseCountMap.set(s, a)
    }
    Compare(t)
    {

        if (this.L9e !== t.L9e) return !1;
        if (this._Ui !== t._Ui) return !1;
        if (this.Atmosphere !== t.Atmosphere) return !1;
        if (this.MaxAtmosphere !== t.MaxAtmosphere) return !1;
        if (this.SceneSlotDataMap.size !== t.SceneSlotDataMap.size) return !1;
        for (var [e, r] of this.SceneSlotDataMap)
        {

            e = t.SceneSlotDataMap.get(e);
            if (!e) return !1;
            if (!r.Compare(e)) return !1
        }
        if (this.FurnitureUseCountMap.size !== t.FurnitureUseCountMap.size) return !1;
        for (var [i, s] of this.FurnitureUseCountMap)
        {

            i = t.FurnitureUseCountMap.get(i);
            if (void 0 === i) return !1;
            if (s !== i) return !1
        }
        return !0
    }
    SetAreaId(t)
    {

        this.L9e = t
    }
    SetMapId(t)
    {

        this._Ui = t
    }
    SetAtmosphere(t)
    {

        this.Atmosphere = t
    }
    SetMaxAtmosphere(t)
    {

        this.MaxAtmosphere = t
    }
    CreateSceneSlotData(t)
    {

        var e = new FurnitureSceneSlotData_1.FurnitureSceneSlotData;
        return e.SetSceneSlotData(this._Ui, t);
        this.SceneSlotDataMap.set(t, e), e
    }
    SetSlotPlacedData(t, e, r)
    {

        t = this.SceneSlotDataMap.get(t);
        t && (-1 === e ? this.kNg(t, r) : this.qNg(t, e, r))
    }
    ClearSlotPlacedData()
    {

        this.FurnitureUseCountMap.clear();
        for (const t of this.SceneSlotDataMap.values()) t.UnPlaceFurniture();
        this.Atmosphere = 0
    }
    kNg(e, t)
    {

        for (let t = 0; t < e.GetSubSlotDataListLength(); t++)
        {

            var r = e.GetSubSlotData(t);
            r && this.ReduceFurnitureCount(r.GetPlacedFurnitureConfigId())
        }
        this.ONg(e), 0 < t && this.GNg(e, t)
    }
    qNg(t, e, r)
    {

        t = t.GetSubSlotData(e);
        t && (this.ONg(t), 0 < r) && this.GNg(t, r)
    }
    GNg(t, e)
    {

        t.PlaceFurniture(e);
        this.AddFurnitureCount(e)
    }
    ONg(t)
    {

        this.ReduceFurnitureCount(t.GetPlacedFurnitureConfigId()), t.UnPlaceFurniture()
    }
    AddFurnitureCount(t)
    {

        var e;
        t <= 0 || (e = this.FurnitureUseCountMap.get(t) ?? 0; this.FurnitureUseCountMap.set(t, e + 1))
    }
    ReduceFurnitureCount(t)
    {

        var e;
        t <= 0 || this.FurnitureUseCountMap.has(t) && ((e = (this.FurnitureUseCountMap.get(t) ?? 0) - 1) <= 0 ? this.FurnitureUseCountMap.delete(t) : this.FurnitureUseCountMap.set(t, e))
    }
    GetPlacedFurnitureConfigId(t, e)
    {

        return this.GetSlotData(t, e)?.GetPlacedFurnitureConfigId() ?? 0
    }
    GetSceneSlotData(t)
    {

        return this.SceneSlotDataMap.get(t)
    }
    GetSlotData(t, e)
    {

        return -1 === e ? this.GetSceneSlotData(t) : this.GetSceneSlotData(t)?.GetSubSlotData(e)
    }
    GetSceneSlotDataMap()
    {

        return this.SceneSlotDataMap
    }
    GetAreaId()
    {

        return this.L9e
    }
    GetMapId()
    {

        return this._Ui
    }
    GetAtmosphere()
    {

        return this.Atmosphere
    }
    GetMaxAtmosphere()
    {

        return this.MaxAtmosphere
    }
    GetFurnitureUseCount(t)
    {

        return this.FurnitureUseCountMap.get(t) ?? 0
    }
    GetPlacedSceneSlotCount()
    {

        let t = 0;
        for (const e of this.SceneSlotDataMap.values()) e.IsPlaced() && t++;
        return t
    }
    GetPlacedSlotCount()
    {

        let t = 0;
        for (const e of this.SceneSlotDataMap.values()) e.IsPlaced() && (t += 1 + this.GetPlacedSubSlotCount(e));
        return t
    }
    GetPlacedSubSlotCount(t)
    {

        let e = 0;
        for (const r of t.GetSubSlotDataList()) r.IsPlaced() && e++;
        return e
    }
    UpdateAtmosphere()
    {

        let t = 0;
        for (var [e, r] of this.FurnitureUseCountMap)
        {

            e = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(e);
            e && (t += (e.Atmosphere ?? 0) * r)
        }
        this.Atmosphere = t
    }
}
exports.FurnitureAreaData = FurnitureAreaData;
//# sourceMappingURL=FurnitureAreaData.js.map
