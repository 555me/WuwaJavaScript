"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureGroupEntityItem = void 0;
const TemplateConfigByBlueprintType_1 = require("../../../../../Core/Define/ConfigQuery/TemplateConfigByBlueprintType"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FurnitureSceneItemBase_1 = require("./FurnitureSceneItemBase");
class FurnitureGroupEntityItem extends FurnitureSceneItemBase_1.FurnitureSceneItemBase {
    constructor(e) {
        super(e), this.wag = [], this.SceneItemType = 2
    }
    async LoadAsyncImplement(e) {
        var r = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(this.FurnitureConfigId);
        if (!r) return !1;
        r = ModelManager_1.ModelManager.FurnitureModel.GetFurnitureEntityGroupData(r.EntityId);
        if (!r) return !1;
        var t = [];
        for (const s of r) {
            var n = s.EntityData,
                i = TemplateConfigByBlueprintType_1.configTemplateConfigByBlueprintType.GetConfig(n
                    .BlueprintType),
                i = JSON.parse(i.ComponentsData),
                i = (0, IComponent_1.getComponent)(i, "ModelComponent");
            if (!i) return !1;
            if ("LevelPrefab" !== i.ModelType.Type) return !1;
            i = i.ModelType.PrefabPath;
            if (!i || StringUtils_1.StringUtils.IsBlank(i)) return !1;
            var o = Transform_1.Transform.Create(),
                n = (ModelManager_1.ModelManager.FurnitureModel.CoverTransform(n.Transform)
                    .ComposeTransforms(e, o), new FurnitureSceneItemBase_1.FurnitureLevelContext(o, i));
            this.wag.push(n), t.push(this.LoadLevelInstanceAsync(n))
        }
        return (await Promise.all(t))
            .every(e => e)
    }
    ShowImplement() {
        for (const e of this.wag) this.ShowLevelInstance(e)
    }
    HideImplement() {
        for (const e of this.wag) this.HideLevelInstance(e)
    }
    UnloadImplement() {
        for (const e of this.wag) this.UnloadLevelInstance(e);
        this.wag.length = 0
    }
}
exports.FurnitureGroupEntityItem = FurnitureGroupEntityItem;
//# sourceMappingURL=FurnitureGroupEntityItem.js.map
