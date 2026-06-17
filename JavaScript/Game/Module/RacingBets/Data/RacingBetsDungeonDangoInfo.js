"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsDungeonDangoInfo = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class RacingBetsDungeonDangoInfo
{

    constructor(e)
    {

        this.DangoId = 0;
        this.DiceId = 0;
        this.EntityId = 0;
        this.BpId = 0;
        this.CurPoint = 0;
        this.High = 0;
        this.Rank = 0;
        this.LastRank = 0;
        this.DangoId = e.Kz_;
        this.CurPoint = e.iMs;
        this.DiceId = e.pJ_;
        this.High = e.vJ_;
        this.EntityId = MathUtils_1.MathUtils.LongToNumber(e.F4n);
        this.BpId = e.rAc
    }
    RealPoint()
    {

        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()?.Id;
        return e ? (e = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e), ((this.CurPoint - 1) % e + e) % e + 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID"), 0)
    }
    GetDiceConfig()
    {

        return ConfigManager_1.ConfigManager.DangoConfig?.GetDiceById(this.DiceId)
    }
    GetDiceIcon(e)
    {

        var t = this.GetDiceConfig();
        if (!t) return StringUtils_1.EMPTY_STRING;
        switch (e)
        {

            case 1:
                return t.DicePointOneIcon;
            case 2:
                return t.DicePointTwoIcon;
            case 3:
                return t.DicePointThreeIcon;
            case 4:
                return t.DicePointFourIcon;
            case 5:
                return t.DicePointFiveIcon;
            case 6:
                return t.DicePointSixIcon;
            default:
                return StringUtils_1.EMPTY_STRING
        }
    }
    IsHalfPass()
    {

        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()?.Id;
        return e ? (e = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e); this.CurPoint >= e / 2) : (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID"), !1)
    }
    IsAbuDango()
    {

        return 1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(this.DangoId))?.Type
    }
}
exports.RacingBetsDungeonDangoInfo = RacingBetsDungeonDangoInfo;
//# sourceMappingURL=RacingBetsDungeonDangoInfo.js.map
