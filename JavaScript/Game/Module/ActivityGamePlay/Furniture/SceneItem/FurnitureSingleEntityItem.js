"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureSingleEntityItem = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
FurnitureSceneItemBase_1 = require("./FurnitureSceneItemBase");
class FurnitureSingleEntityItem extends FurnitureSceneItemBase_1.FurnitureSceneItemBase
{

    constructor(e)
    {

        super(e);
        this.Ooa = void 0;
        this.SceneItemType = 1
    }
    async LoadAsyncImplement(e)
    {

        var t = ModelManager_1.ModelManager.FurnitureModel.GetFurnitureSingleEntityPrefabPath(this.FurnitureConfigId);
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
exports.FurnitureSingleEntityItem = FurnitureSingleEntityItem;
//# sourceMappingURL=FurnitureSingleEntityItem.js.map
