"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentData = void 0;
const QualityInfoById_1 = require("../../../Core/Define/ConfigQuery/QualityInfoById"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class RoleOrnamentData {
    constructor(e) {
        this.xe = void 0, this.xe = e
    }
    GetOrnamentConfig() {
        return ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.xe)
    }
    GetItemConfig() {
        return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.xe)
    }
    GetId() {
        return this.xe
    }
    GetRoleSkinIds() {
        return this.GetOrnamentConfig().RoleSkinIds
    }
    GetGroupId() {
        return this.GetOrnamentConfig().OrGroupId
    }
    GetName() {
        return this.GetItemConfig().Name
    }
    GetTypeDescription() {
        return this.GetItemConfig().TypeDescription
    }
    GetBgDescription() {
        return this.GetItemConfig().BgDescription ?? ""
    }
    GetQuality() {
        return this.GetItemConfig().QualityId
    }
    IsOwn() {
        return ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(this.xe)
    }
    GetSortIndex() {
        return this.GetItemConfig().SortIndex
    }
    GetBuyPreviewQualityBgPath() {
        var e = this.GetQuality();
        return QualityInfoById_1.configQualityInfoById.GetConfig(e).RoleSkinQualityBg
    }
    GetPreviewTextureInBuyView() {
        return this.GetOrnamentConfig().PreviewTextureInBuyView
    }
}
exports.RoleOrnamentData = RoleOrnamentData;
//# sourceMappingURL=RoleOrnamentData.js.map