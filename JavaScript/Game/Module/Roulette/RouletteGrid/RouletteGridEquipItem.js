"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteGridEquipItem = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteGridBase_1 = require("./RouletteGridBase");
class RouletteGridEquipItem extends RouletteGridBase_1.RouletteGridBase {
    async Init() {
        var e, t, o;
        this.Data.ShowNum = !1, this.IsDataValid() ? (o = this.Data.Id, e = ConfigManager_1.ConfigManager
            .InventoryConfig.GetItemConfig(o), t = ConfigManager_1.ConfigManager.SpecialItemConfig
            .GetConfig(o), e || Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 37,
                "[FuncMenuWheel]轮盘道具格子对应ItemId不存在", ["ItemId", o]), t && !t.NeedShowNum || (this.Data
                .ShowNum = !0, t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o),
                this.Data.DataNum = t), this.Data.Name = e.Name, this.IsIconTexture = !0, await this
            .LoadIconByItemId(this.Data.Id)) : 1 === this.Data.State && (this.Data.Name =
            "ExploreTools_10001_Name", this.IsIconTexture = !1, o = CommonParamById_1.configCommonParamById
            .GetStringConfig("Roulette_EmptyItem_Sprite"), await this.LoadSpriteIcon(o))
    }
    OnSelect(e) {
        e && 1 === this.Data.State && (0 === this.Data.Id ? ControllerHolder_1.ControllerHolder
            .RouletteController.OpenEmptyTips() : this.IsDataValid() && (ModelManager_1.ModelManager
                .ExploreModel.SetExploreSkillId(3001, 0, "RouletteGridEquipItem.OnSelect"),
                ControllerHolder_1.ControllerHolder.RouletteController.EquipItemSetRequest(this.Data.Id,
                    e => {
                        e && AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_roulette_new_equip")
                    })))
    }
}
exports.RouletteGridEquipItem = RouletteGridEquipItem;
//# sourceMappingURL=RouletteGridEquipItem.js.map
