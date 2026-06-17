"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureSingleLevelItem = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
FurnitureSceneItemBase_1 = require("./FurnitureSceneItemBase");
class FurnitureSingleLevelItem extends FurnitureSceneItemBase_1.FurnitureSceneItemBase
{

    constructor(e)
    {

        super(e);
        this.Ooa = void 0;
        this.SceneItemType = 0
    }
    async LoadAsyncImplement(e)
    {

        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(this.FurnitureConfigId)?.PrefabPath;
        return !(!t || StringUtils_1.StringUtils.IsBlank(t)) && (this.Ooa = new FurnitureSceneItemBase_1.FurnitureLevelContext(e, t); this.LoadLevelInstanceAsync(this.Ooa))
    }
    ShowImplement()
    {

        this.Ooa && this.ShowLevelInstance(this.Ooa)
    }
    HideImplement()
    {

        this.Ooa && this.HideLevelInstance(this.Ooa)
    }
    UnloadImplement()
    {

        this.Ooa && (this.UnloadLevelInstance(this.Ooa); this.Ooa = void 0)
    }
}
exports.FurnitureSingleLevelItem = FurnitureSingleLevelItem;
//# sourceMappingURL=FurnitureSingleLevelItem.js.map
