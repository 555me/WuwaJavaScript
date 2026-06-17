"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueController = exports.INSTANT_CUE_HANDLE = exports.INVALID_CUE_HANDLE = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../Core/Common/Log");
GameplayCueById_1 = require("../../../../../../../../Core/Define/ConfigQuery/GameplayCueById");
exports.INVALID_CUE_HANDLE = 0;
exports.INSTANT_CUE_HANDLE = -1;
class GameplayCueController
{

    static GetConfigById(e)
    {

        var t = GameplayCueById_1.configGameplayCueById.GetConfig(e);
        if (t) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28, "无法找到Cue配置！", ["cueId", e])
    }
    static GenerateHandle()
    {

        return ++this.i$a
    }
    static GetMaterialType(e)
    {

        return e instanceof UE.PD_CharacterControllerData_C ? 1 : e instanceof UE.PD_CharacterControllerDataGroup_C ? 2 : 0
    }
    static GetTargetSourceType(e)
    {

        return 1 === Number(e[0] ?? 0) ? 1 : 0
    }
}(exports.GameplayCueController = GameplayCueController).i$a = 0;
//# sourceMappingURL=GameplayCueController.js.map
