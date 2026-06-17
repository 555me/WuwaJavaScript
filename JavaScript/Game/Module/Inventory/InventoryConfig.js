"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InventoryConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Lru_1 = require("../../../Core/Container/Lru"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    AbyssItemById_1 = require("../../../Core/Define/ConfigQuery/AbyssItemById"),
    AccessPathById_1 = require("../../../Core/Define/ConfigQuery/AccessPathById"),
    BackgroundCardById_1 = require("../../../Core/Define/ConfigQuery/BackgroundCardById"),
    CalabashSkinById_1 = require("../../../Core/Define/ConfigQuery/CalabashSkinById"),
    ChatBgById_1 = require("../../../Core/Define/ConfigQuery/ChatBgById"),
    ChatDialogById_1 = require("../../../Core/Define/ConfigQuery/ChatDialogById"),
    FlySkinConfigById_1 = require("../../../Core/Define/ConfigQuery/FlySkinConfigById"),
    FurnitureById_1 = require("../../../Core/Define/ConfigQuery/FurnitureById"),
    HonamiStoryItemById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryItemById"),
    HonamiStoryWeaponById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryWeaponById"),
    ItemInfoById_1 = require("../../../Core/Define/ConfigQuery/ItemInfoById"),
    ItemMainTypeAll_1 = require("../../../Core/Define/ConfigQuery/ItemMainTypeAll"),
    ItemMainTypeById_1 = require("../../../Core/Define/ConfigQuery/ItemMainTypeById"),
    ItemShowTypeById_1 = require("../../../Core/Define/ConfigQuery/ItemShowTypeById"),
    MotorDecorationsById_1 = require("../../../Core/Define/ConfigQuery/MotorDecorationsById"),
    MotorFrameById_1 = require("../../../Core/Define/ConfigQuery/MotorFrameById"),
    MotorSkinById_1 = require("../../../Core/Define/ConfigQuery/MotorSkinById"),
    MotorStickerById_1 = require("../../../Core/Define/ConfigQuery/MotorStickerById"),
    OrnamentById_1 = require("../../../Core/Define/ConfigQuery/OrnamentById"),
    PackageCapacityAll_1 = require("../../../Core/Define/ConfigQuery/PackageCapacityAll"),
    PackageCapacityByPackageId_1 = require("../../../Core/Define/ConfigQuery/PackageCapacityByPackageId"),
    PhantomBattleBadgeById_1 = require("../../../Core/Define/ConfigQuery/PhantomBattleBadgeById"),
    PhantomBattleCardById_1 = require("../../../Core/Define/ConfigQuery/PhantomBattleCardById"),
    PhantomCustomizeItemByItemId_1 = require("../../../Core/Define/ConfigQuery/PhantomCustomizeItemByItemId"),
    PhantomItemByItemId_1 = require("../../../Core/Define/ConfigQuery/PhantomItemByItemId"),
    PhantomItemByMonsterId_1 = require("../../../Core/Define/ConfigQuery/PhantomItemByMonsterId"),
    PinballRoleConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballRoleConfigById"),
    PinballWeaponConfigById_1 = require("../../../Core/Define/ConfigQuery/PinballWeaponConfigById"),
    PlayerHeadReById_1 = require("../../../Core/Define/ConfigQuery/PlayerHeadReById"),
    PlayerTitleById_1 = require("../../../Core/Define/ConfigQuery/PlayerTitleById"),
    PreviewItemById_1 = require("../../../Core/Define/ConfigQuery/PreviewItemById"),
    QualityInfoById_1 = require("../../../Core/Define/ConfigQuery/QualityInfoById"),
    RogueCurrencyById_1 = require("../../../Core/Define/ConfigQuery/RogueCurrencyById"),
    RogueResCurrencyById_1 = require("../../../Core/Define/ConfigQuery/RogueResCurrencyById"),
    RoleSkinById_1 = require("../../../Core/Define/ConfigQuery/RoleSkinById"),
    TypeInfoById_1 = require("../../../Core/Define/ConfigQuery/TypeInfoById"),
    WeaponConfByItemId_1 = require("../../../Core/Define/ConfigQuery/WeaponConfByItemId"),
    WeaponSkinById_1 = require("../../../Core/Define/ConfigQuery/WeaponSkinById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    InventoryDefine_1 = require("./InventoryDefine"),
    ItemConfig_1 = require("./ItemConfig"),
    ITEM_LRU_SIZE = 20;
class InventoryConfig extends ConfigBase_1.ConfigBase {
        constructor() {
            super(...arguments), this.Eci = new Map, this.Sci = new Map, this.yci = new Map, this.G9 = new Lru_1
                .Lru(ITEM_LRU_SIZE, e => this.jBa(e))
        }
        GetAllMainTypeConfig() {
            return ItemMainTypeAll_1.configItemMainTypeAll.GetConfigList()
        }
        GetItemMainTypeConfig(e) {
            return ItemMainTypeById_1.configItemMainTypeById.GetConfig(e)
        }
        GetItemMainTypeFilterSortUseWayId(e) {
            e = this.GetItemMainTypeConfig(e);
            if (e) return e.UseWayId
        }
        GetAccessPathConfig(e) {
            return AccessPathById_1.configAccessPathById.GetConfig(e)
        }
        GetItemQualityConfig(e) {
            return QualityInfoById_1.configQualityInfoById.GetConfig(e)
        }
        GetItemConfigData(e) {
            InventoryConfig.Ici.Start();
            var n = this.G9.Get(e);
            return n ? (this.G9.Put(n), InventoryConfig.Ici.Stop()) : (n = this.G9.Create(e), this.G9.Put(n),
                InventoryConfig.Ici.Stop()), n
        }
        jBa(e) {
            let n = void 0;
            var r, o = this.GetItemDataTypeByConfigId(e);
            switch (o) {
                case 2:
                    n = this.GetWeaponItemConfig(e);
                    break;
                case 3:
                    n = this.GetPhantomItemConfig(e);
                    break;
                case 4:
                    var i = this.GetPhantomCustomizeItemConfig(e);
                    i && (n = 0 < i.SkinItemId ? this.GetPhantomItemConfig(i.SkinItemId) : this
                        .GetPhantomItemConfig(i.PhantomId));
                    break;
                case 0:
                case 5:
                    n = this.GetItemConfig(e);
                    break;
                case 1:
                    n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
                    break;
                case 6:
                    n = BackgroundCardById_1.configBackgroundCardById.GetConfig(e);
                    break;
                case 7:
                    n = this.GetPreviewItemConfig(e);
                    break;
                case 8:
                    n = RogueCurrencyById_1.configRogueCurrencyById.GetConfig(e);
                    break;
                case 9:
                    n = RogueResCurrencyById_1.configRogueResCurrencyById.GetConfig(e);
                    break;
                case 10:
                    n = WeaponSkinById_1.configWeaponSkinById.GetConfig(e);
                    break;
                case 11:
                    n = RoleSkinById_1.configRoleSkinById.GetConfig(e);
                    break;
                case 14:
                    n = FlySkinConfigById_1.configFlySkinConfigById.GetConfig(e);
                    break;
                case 12:
                    n = PlayerHeadReById_1.configPlayerHeadReById.GetConfig(e);
                    break;
                case 13:
                    n = AbyssItemById_1.configAbyssItemById.GetConfig(e);
                    break;
                case 15:
                    n = PhantomBattleCardById_1.configPhantomBattleCardById.GetConfig(e);
                    break;
                case 16:
                    n = PhantomBattleBadgeById_1.configPhantomBattleBadgeById.GetConfig(e);
                    break;
                case 17:
                    n = HonamiStoryItemById_1.configHonamiStoryItemById.GetConfig(e);
                    break;
                case 19:
                    n = HonamiStoryWeaponById_1.configHonamiStoryWeaponById.GetConfig(e);
                    break;
                case 18:
                    n = CalabashSkinById_1.configCalabashSkinById.GetConfig(e);
                    break;
                case 20:
                    n = this.GetItemConfig(e);
                    break;
                case 25:
                    n = MotorFrameById_1.configMotorFrameById.GetConfig(e);
                    break;
                case 21:
                    n = MotorStickerById_1.configMotorStickerById.GetConfig(e);
                    break;
                case 26:
                    n = MotorDecorationsById_1.configMotorDecorationsById.GetConfig(e);
                    break;
                case 27:
                    n = MotorSkinById_1.configMotorSkinById.GetConfig(e);
                    break;
                case 24:
                    n = FurnitureById_1.configFurnitureById.GetConfig(e);
                    break;
                case 28:
                    n = OrnamentById_1.configOrnamentById.GetConfig(e);
                    break;
                case 22:
                    n = ChatDialogById_1.configChatDialogById.GetConfig(e);
                    break;
                case 23:
                    n = ChatBgById_1.configChatBgById.GetConfig(e);
                    break;
                case 29:
                    n = PinballRoleConfigById_1.configPinballRoleConfigById.GetConfig(e);
                    break;
                case 30:
                    n = PinballWeaponConfigById_1.configPinballWeaponConfigById.GetConfig(e)
            }
            if (n) return (r = new ItemConfig_1.ItemConfig)
                .Refresh(n, o, e), r
        }
        GetItemDataTypeByConfigId(e) {
            return void 0 === InventoryConfig._bc && (InventoryConfig._bc = ConfigManager_1.ConfigManager
                    .InventoryConfig.GetErrorPhantomSpecialIdList()), void 0 !== InventoryConfig._bc &&
                InventoryConfig._bc.includes(e) ? 4 : e >= InventoryDefine_1.weaponIdRange[0] && e <=
                InventoryDefine_1.weaponIdRange[1] ? 2 : e >= InventoryDefine_1.phantomIdRange[0] && e <=
                InventoryDefine_1.phantomIdRange[1] ? 3 : e >= InventoryDefine_1.phantomSpecificIdRange[0] && e <=
                InventoryDefine_1.phantomSpecificIdRange[1] ? 4 : e >= InventoryDefine_1.roleIdRange[0] && e <=
                InventoryDefine_1.roleIdRange[1] ? 1 : e >= InventoryDefine_1.virtualIdRange[0] && e <=
                InventoryDefine_1.virtualIdRange[1] ? 5 : e >= InventoryDefine_1.cardIdRange[0] && e <=
                InventoryDefine_1.cardIdRange[1] ? 6 : e >= InventoryDefine_1.previewItemIdRange[0] && e <=
                InventoryDefine_1.previewItemIdRange[1] ? 7 : e >= InventoryDefine_1.rogueCurrencyIdRange[0] && e <=
                InventoryDefine_1.rogueCurrencyIdRange[1] ? 8 : e >= InventoryDefine_1.rogueResCurrencyIdRange[0] &&
                e <= InventoryDefine_1.rogueResCurrencyIdRange[1] ? 9 : e >= InventoryDefine_1.weaponSkinIdRange[
                0] && e < InventoryDefine_1.weaponSkinIdRange[1] ? 10 : e >= InventoryDefine_1.roleSkinIdRange[0] &&
                e < InventoryDefine_1.roleSkinIdRange[1] ? 11 : e >= InventoryDefine_1.playerHeadRange[0] && e <
                InventoryDefine_1.playerHeadRange[1] ? 12 : e >= InventoryDefine_1.DangoAbyssItemRange[0] && e <
                InventoryDefine_1.DangoAbyssItemRange[1] ? 13 : e >= InventoryDefine_1.flySkinIdRange[0] && e <
                InventoryDefine_1.flySkinIdRange[1] ? 14 : e >= InventoryDefine_1.PhantomArenaCardItemRange[0] &&
                e < InventoryDefine_1.PhantomArenaCardItemRange[1] ? 15 : e >= InventoryDefine_1
                .PhantomArenaBadgeItemRange[0] && e < InventoryDefine_1.PhantomArenaBadgeItemRange[1] ? 16 : e >=
                InventoryDefine_1.HonamiStoryItemRange[0] && e <= InventoryDefine_1.HonamiStoryItemRange[1] ? 17 :
                e >= InventoryDefine_1.HonamiStoryWeaponRange[0] && e <= InventoryDefine_1.HonamiStoryWeaponRange[
                1] ? 19 : e >= InventoryDefine_1.calabashSkinIdRange[0] && e < InventoryDefine_1
                .calabashSkinIdRange[1] ? 18 : e >= InventoryDefine_1.InfrastructureItemRange[0] && e <
                InventoryDefine_1.InfrastructureItemRange[1] ? 20 : e >= InventoryDefine_1.MotorFrameItemRange[0] &&
                e < InventoryDefine_1.MotorFrameItemRange[1] ? 25 : e >= InventoryDefine_1.MotorStickerItemRange[
                0] && e < InventoryDefine_1.MotorStickerItemRange[1] ? 21 : e >= InventoryDefine_1
                .MotorDecorationItemRange[0] && e < InventoryDefine_1.MotorDecorationItemRange[1] ? 26 : e >=
                InventoryDefine_1.MotorSkinItemRange[0] && e < InventoryDefine_1.MotorSkinItemRange[1] ? 27 : e >=
                InventoryDefine_1.PhoneChatDialogItemRange[0] && e < InventoryDefine_1.PhoneChatDialogItemRange[1] ?
                22 : e >= InventoryDefine_1.PhoneChatBackGroundItemRange[0] && e < InventoryDefine_1
                .PhoneChatBackGroundItemRange[1] ? 23 : e >= InventoryDefine_1.FurnitureItemRange[0] && e <
                InventoryDefine_1.FurnitureItemRange[1] ? 24 : e >= InventoryDefine_1.OrnamentItemRange[0] && e <
                InventoryDefine_1.OrnamentItemRange[1] ? 28 : e >= InventoryDefine_1.PinballRoleItemRange[0] && e <
                InventoryDefine_1.PinballRoleItemRange[1] ? 29 : e >= InventoryDefine_1.PinballWeaponItemRange[0] &&
                e < InventoryDefine_1.PinballWeaponItemRange[1] ? 30 : 0
        }
        GetItemConfig(e) {
            return ItemInfoById_1.configItemInfoById.GetConfig(e)
        }
        GetPreviewItemConfig(e) {
            return PreviewItemById_1.configPreviewItemById.GetConfig(e)
        }
        GetWeaponItemConfig(e) {
            return WeaponConfByItemId_1.configWeaponConfByItemId.GetConfig(e)
        }
        GetPhantomItemConfig(e) {
            return PhantomItemByItemId_1.configPhantomItemByItemId.GetConfig(e)
        }
        GetPhantomCustomizeItemConfig(e) {
            return PhantomCustomizeItemByItemId_1.configPhantomCustomizeItemByItemId.GetConfig(e)
        }
        GetPhantomItemConfigListByMonsterId(e) {
            var n = PhantomItemByMonsterId_1.configPhantomItemByMonsterId.GetConfigList(e);
            return n || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 8, "表格查询不到配置ID", ["MonsterId", e]), n
        }
        GetCardItemConfig(e) {
            return BackgroundCardById_1.configBackgroundCardById.GetConfig(e)
        }
        GetErrorPhantomSpecialIdList() {
            return CommonParamById_1.configCommonParamById.GetIntArrayConfig("SpecialPhantomCustomizeItem")
        }
        GetAllPackageConfig() {
            return PackageCapacityAll_1.configPackageCapacityAll.GetConfigList()
        }
        GetPackageConfig(e) {
            return PackageCapacityByPackageId_1.configPackageCapacityByPackageId.GetConfig(e)
        }
        GetItemTypeConfig(e) {
            return TypeInfoById_1.configTypeInfoById.GetConfig(e)
        }
        GetItemShowTypeConfig(e) {
            return ItemShowTypeById_1.configItemShowTypeById.GetConfig(e)
        }
        GetPlayerTitleItemConfig(e) {
            return PlayerTitleById_1.configPlayerTitleById.GetConfig(e)
        }
        GetItemQualityByItemIdAndQuality(e, n) {
            return void 0 === e ? ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityConfig(n) : 17 === (
                    e = this.GetItemDataTypeByConfigId(e)) ? ConfigManager_1.ConfigManager.HonamiStoryConfig
                .GetHonamiStoryQuality(n) : 13 === e ? ConfigManager_1.ConfigManager.DangoAbyssConfig
                .GetAbyssQualityById(n) : ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityConfig(n)
        }
        GetItemQualityByConfig(e) {
            var n = e.QualityId,
                e = e.ItemType;
            return 28 === e ? ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(n) : 60006 ===
                e ? ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityById(n) : ConfigManager_1
                .ConfigManager.InventoryConfig.GetItemQualityConfig(n)
        }
        GetPhantomFusionThreshold() {
            return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomFusionThreshold") ?? 1e3
        }
        GetPhantomDiscardThreshold() {
            return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomDiscardThreshold") ?? 2500
        }
        OnClear() {
            return this.Eci.clear(), this.Sci.clear(), this.yci.clear(), this.G9.Clear(), !0
        }
    }(exports.InventoryConfig = InventoryConfig)
    .Ici = Stats_1.Stat.Create("GetItemConfigData");
//# sourceMappingURL=InventoryConfig.js.map
