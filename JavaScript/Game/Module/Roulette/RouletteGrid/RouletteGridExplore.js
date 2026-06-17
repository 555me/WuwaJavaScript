"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteGridExplore = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteGridBase_1 = require("./RouletteGridBase"),
    RouletteGridForbiddenSettings_1 = require("./RouletteGridForbiddenSettings");
class RouletteGridExplore extends RouletteGridBase_1.RouletteGridBase {
    async Init() {
        var e;
        this.IsIconTexture = !1, this.Data.ShowNum = !1, this.IsDataValid() && ((e = ModelManager_1.ModelManager
            .RouletteModel.UnlockExploreSkillDataMap.get(this.Data.Id)) ? (this.Data.Name = e.Name, this
            .Data.ShowNum = ModelManager_1.ModelManager.RouletteModel.IsExploreSkillHasNumBySkillData(
            e), this.Data.DataNum = ModelManager_1.ModelManager.RouletteModel
            .GetExploreSkillShowNumBySkillData(e), await this.LoadSpriteIcon(e.Icon), this.Data
            .UseType = e.UseType) : (this.Data.Name = "Fishing_SkillUnlock", e = ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath("SP_RouletteGridLock"), await this
            .LoadSpriteIcon(e)))
    }
    OnSelect(e) {
        if (e && this.IsDataValid())
            if (0 === this.Data.State) RouletteGridForbiddenSettings_1.RouletteGridForbiddenSettings
                .TipsForbiddenState(this.Data.GridType, this.Data.Id);
            else if (5 === this.Data.State) RouletteGridForbiddenSettings_1.RouletteGridForbiddenSettings
            .TipsLockState(this.Data.GridType, this.Data.Id);
        else switch (this.Data.UseType) {
            case 0:
                var t = this.Data.Id;
                ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(t, 0,
                        "RouletteGridExplore.OnSelect"), ControllerHolder_1.ControllerHolder
                    .RouletteController.ExploreSkillSetRequest(t, e => {
                        e && AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_roulette_new_equip")
                    }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangeVisionSkillByTab, this
                        .Data.Id);
                break;
            case 1:
                ControllerHolder_1.ControllerHolder.RouletteExploreSkillController.UseRouletteExploreId(this
                    .Data.Id)
        }
    }
}
exports.RouletteGridExplore = RouletteGridExplore;
//# sourceMappingURL=RouletteGridExplore.js.map
