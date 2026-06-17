"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureSceneItemManager = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
FurnitureDefine_1 = require("../FurnitureDefine");
FurnitureGroupEntityItem_1 = require("./FurnitureGroupEntityItem");
FurnitureSingleEntityItem_1 = require("./FurnitureSingleEntityItem");
FurnitureSingleLevelItem_1 = require("./FurnitureSingleLevelItem");
class FurnitureSceneItemManager
{

    constructor()
    {

        this.hKf = new Map;
        this.Qwg = []
    }
    GetSceneSlotItemInfo(e)
    {

        return this.hKf.get(e)
    }
    GetOrCreateSceneSlotItemInfo(e)
    {

        let t = this.GetSceneSlotItemInfo(e);
        return t || (t = {

            SlotEntityId: e,
            RootFurnitureSceneItem: void 0,
            SubFurnitureSceneItemMap: new Map
        }; this.hKf.set(e, t)), t
    }
    GetSceneSlotItemInfoMap()
    {

        return this.hKf
    }
    Pag(e)
    {

        switch (ModelManager_1.ModelManager.FurnitureModel.GetFurnitureSceneItemType(e))
        {

            case 0:
                return new FurnitureSingleLevelItem_1.FurnitureSingleLevelItem(e);
            case 1:
                return new FurnitureSingleEntityItem_1.FurnitureSingleEntityItem(e);
            case 2:
                return new FurnitureGroupEntityItem_1.FurnitureGroupEntityItem(e)
        }
        return new FurnitureSingleLevelItem_1.FurnitureSingleLevelItem(e)
    }
    HasRootFurnitureSceneItem(e)
    {

        return void 0 !== this.GetSceneSlotItemInfo(e)?.RootFurnitureSceneItem
    }
    HasSubFurnitureSceneItem(e, t)
    {

        return this.GetSceneSlotItemInfo(e)?.SubFurnitureSceneItemMap.has(t) ?? !1
    }
    async LoadRootFurnitureSceneItemAsync(e, t, r, n)
    {

        return !(t <= 0 || (e = this.GetOrCreateSceneSlotItemInfo(e)).RootFurnitureSceneItem) && (t = this.Pag(t); e.RootFurnitureSceneItem = t, n ? t.LoadAndShowAsync(r) : t.LoadAsync(r))
    }
    UnloadRootFurnitureSceneItem(e)
    {

        e = this.GetSceneSlotItemInfo(e);
        e && this.JFg(e)
    }
    JFg(e)
    {

        var t = e.RootFurnitureSceneItem;
        t && (t.Unload(); e.RootFurnitureSceneItem = void 0)
    }
    async LoadSubFurnitureSceneItemAsync(e, t, r, n, i)
    {

        return !(t <= 0 || (e = this.GetOrCreateSceneSlotItemInfo(e)).SubFurnitureSceneItemMap.has(r)) && (t = this.Pag(t), e.SubFurnitureSceneItemMap.set(r, t), i ? t.LoadAndShowAsync(n) : t.LoadAsync(n))
    }
    ShowRootFurnitureSceneItem(e)
    {

        e = this.GetSceneSlotItemInfo(e);
        e && e.RootFurnitureSceneItem?.Show()
    }
    ShowSubFurnitureSceneItem(e, t)
    {

        e = this.GetSceneSlotItemInfo(e);
        e && e.SubFurnitureSceneItemMap.get(t)?.Show()
    }
    UnloadSubFurnitureSceneItem(e, t)
    {

        e = this.GetSceneSlotItemInfo(e);
        e && this.zFg(e, t)
    }
    zFg(e, t)
    {

        e = e.SubFurnitureSceneItemMap;
        e.has(t) && (e.get(t)?.Unload(), e.delete(t))
    }
    UnloadAllSubFurnitureSceneItem(e)
    {

        e = this.GetSceneSlotItemInfo(e);
        if (e)
        {

            e = e.SubFurnitureSceneItemMap;
            for (const t of e.values()) t.Unload();
            e.clear()
        }
    }
    UnloadAllFurnitureSceneItem()
    {

        if (0 !== this.hKf.size)
        {

            for (const e of this.hKf.values())
            {

                e.RootFurnitureSceneItem?.Unload();
                for (const t of e.SubFurnitureSceneItemMap.values()) t.Unload()
            }
            this.DoUnloadNeedUnloadedSceneItem();
            this.hKf.clear();
            this.Qwg.length = 0
        }
    }
    MarkFurnitureSceneItemAsNeedUnload(e, t)
    {

        e = this.GetOrCreateSceneSlotItemInfo(e);
        t === FurnitureDefine_1.FURNITURE_SCENE_SLOT_SUB_SLOT_INDEX ? e.RootFurnitureSceneItem && (this.Kwg(e.RootFurnitureSceneItem); e.RootFurnitureSceneItem = void 0) : e.SubFurnitureSceneItemMap.has(t) && (this.Kwg(e.SubFurnitureSceneItemMap.get(t)), e.SubFurnitureSceneItemMap.delete(t))
    }
    Kwg(e)
    {

        e && !this.Qwg.includes(e) && (e.MarkAsNeedUnload(); this.Qwg.push(e))
    }
    DoUnloadNeedUnloadedSceneItem()
    {

        if (0 !== this.Qwg.length)
        {

            for (const e of this.Qwg) e.Unload();
            this.Qwg.length = 0
        }
    }
}
exports.FurnitureSceneItemManager = FurnitureSceneItemManager;
//# sourceMappingURL=FurnitureSceneItemManager.js.map
