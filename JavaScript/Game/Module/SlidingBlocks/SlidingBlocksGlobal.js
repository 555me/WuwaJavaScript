"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlidingBlocksGlobal = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
SETTING_DA_PATH = "/Game/Aki/Data/Gameplay/Tetris/DA_TetrisSetting.DA_TetrisSetting";
class SlidingBlocksGlobal
{

    static get Setting()
    {

        if (SlidingBlocksGlobal.kKm) return SlidingBlocksGlobal.kKm;
        Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SettingDataAsset is undefined")
    }
    static async LoadSettingData()
    {

        if (!this.kKm?.IsValid())
        {

            const l = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("Bp_Tetris_C", () =>
            {

                ResourceSystem_1.ResourceSystem.LoadAsync(SETTING_DA_PATH, UE.Bp_Tetris_C; i =>
                {

                    l.SetResult(i)
                })
            });
            this.kKm = await l.Promise;
            this.kKm?.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "Load Setting Failed", ["Path", SETTING_DA_PATH])
        }
        return this.kKm
    }
    static ClearSettingData()
    {

        this.kKm = void 0
    }
    static GetMoveTrailEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeTetrominoMoveTrailEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeTetrominoMoveTrailEffect.ToAssetPathName()
        }
        return l
    }
    static GetLineClearEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeLineClearEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeLineClearEffect.ToAssetPathName()
        }
        return l
    }
    static GetTetrominoLockEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeTetrominoLockEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeTetrominoLockEffect.ToAssetPathName()
        }
        return l
    }
    static GetTetrominoSpawnEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeTetrominoSpawnEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeTetrominoSpawnEffect.ToAssetPathName()
        }
        return l
    }
    static GetPlayerDeadEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.NormalModePlayerDeadEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModePlayerDeadEffect.ToAssetPathName()
        }
        return l
    }
    static GetPlayerOutlineEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModePlayerOutlineEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModePlayerOutlineEffect.ToAssetPathName()
        }
        return l
    }
    static GetDeadFailEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeFailEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeFailEffect.ToAssetPathName()
        }
        return l
    }
    static GetMinoDestroyEffectPath(i)
    {

        let l = void 0;
        if (SlidingBlocksGlobal.Setting) switch (i)
        {

            case "MainLine":
                l = SlidingBlocksGlobal.Setting.MainLineModeMinoDestroyEffect.ToAssetPathName();
                break;
            case "Normal":
            case "Endless":
                l = SlidingBlocksGlobal.Setting.NormalModeMinoDestroyEffect.ToAssetPathName()
        }
        return l
    }
}(exports.SlidingBlocksGlobal = SlidingBlocksGlobal).kKm = void 0;
//# sourceMappingURL=SlidingBlocksGlobal.js.map
