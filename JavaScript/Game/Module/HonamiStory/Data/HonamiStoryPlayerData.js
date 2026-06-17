"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryPlayerData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    INVALID_NUM = -1;
class HonamiStoryPlayerData {
    constructor() {
        this.PowerLevel = INVALID_NUM, this.LifeSupportLevel = INVALID_NUM, this.LifeSupportId = INVALID_NUM, this
            .l0m = "", this._0m = "", this.u0m = "", this.w6d = new Map
    }
    static Create() {
        return new HonamiStoryPlayerData
    }
    SetLifeSupportLevel(e) {
        if (0 === this.w6d.size) {
            var r = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId,
                r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupportList(r);
            if (!r) return;
            for (const t of r) this.w6d.set(t.Level, t.Id)
        }
        r = this.w6d.get(e);
        r && (r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(r)) && (this.LifeSupportLevel = e,
            this.LifeSupportId = r.Id)
    }
    GetCurLevelId(e) {
        return this.w6d.get(e) ?? 0
    }
    GetCurMaxValue() {
        var e = this.w6d.get(this.LifeSupportLevel);
        return e ? ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(e)
            .SteadyValue : 0
    }
    UpdatePowerLevel() {
        this.PowerLevel = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData()
            .GetPowerLevel(!0)
    }
    GetLifeSupportMaxLevel() {
        let e = 0;
        for (var [r] of this.w6d) e = Math.max(r, e);
        return e
    }
    GetLifeSupportIcon() {
        var e;
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10105) ? (e = ControllerHolder_1.ControllerHolder
            .FormationAttributeController.GetValue(13), ControllerHolder_1.ControllerHolder
            .FormationAttributeController.GetMax(13) / 2 < e ? ("" === this.l0m && (this.l0m = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath("SP_MainBarIcon")), this.l0m) : ("" === this
                ._0m && (this._0m = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "SP_MainBarIconDanger")), this._0m)) : ("" === this.u0m && (this.u0m = ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath("SP_MainBarIconFirst")), this.u0m)
    }
}
exports.HonamiStoryPlayerData = HonamiStoryPlayerData;
//# sourceMappingURL=HonamiStoryPlayerData.js.map
