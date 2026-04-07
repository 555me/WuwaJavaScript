"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksGlobal = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    SETTING_DA_PATH = "/Game/Aki/Data/Gameplay/Tetris/DA_TetrisSetting.DA_TetrisSetting";
class SlidingBlocksGlobal {
    static get Setting() {
        if (SlidingBlocksGlobal.kKm) return SlidingBlocksGlobal.kKm;
        Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SettingDataAsset is undefined")
    }
    static async LoadSettingData() {
        if (!this.kKm?.IsValid()) {
            const t = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("Bp_Tetris_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(SETTING_DA_PATH, UE.Bp_Tetris_C, e => {
                    t.SetResult(e)
                })
            }), this.kKm = await t.Promise, this.kKm?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "Load Setting Failed", ["Path", SETTING_DA_PATH])
        }
        return this.kKm
    }
    static ClearSettingData() {
        this.kKm = void 0
    }
}(exports.SlidingBlocksGlobal = SlidingBlocksGlobal).kKm = void 0;
//# sourceMappingURL=SlidingBlocksGlobal.js.map