"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelMechanicProvider = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
MatchThreeConfig_1 = require("../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
IMechanicContext_1 = require("./IMechanicContext");
LevelMechanic_1 = require("./LevelMechanic");
class LevelMechanicProvider
{
    static GetLevelMechanics(e)
    {
        var a = [];
        let t, c;
        var n = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(e);
        if (n)
        {
            for (const l of n.Enviroments)
            {
                var h = l[0];
                r = l[1];
                i = MatchThreeConfig_1.MatchThreeConfig.GetEnviromentConfig(r);
                if (i)
                {
                    var o = i.Params;
                    switch (i.Type)
                    {
                        case 1:
                        case 2:
                            o.length < 2 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "关卡机制参数不足: 需 2 项", ["Id", r], ["EnvType", i.Type], ["参数数", o.length]) : (M = (_ = 1 === i.Type) ? 3 : 2; _ = _ ? [new IMechanicContext_1.CellZone(1, 5, 1, 6), new IMechanicContext_1.CellZone(0, MatchThreeGameplayDefine_1.ROWS - 1, 0, MatchThreeGameplayDefine_1.COLS - 1)] : [new IMechanicContext_1.CellZone(0, 1, 1, 6), new IMechanicContext_1.CellZone(0, 3, 0, MatchThreeGameplayDefine_1.COLS - 1), new IMechanicContext_1.CellZone(0, 5, 0, MatchThreeGameplayDefine_1.COLS - 1)], a.push(new LevelMechanic_1.GenerateSpecialPieceMechanic(r, h, o[0], o[1], M, _, i.Tip)));
                            break;
                        case 3:
                        case 4:
                            var M = 3 === i.Type ? 3 : 2;
                            _ = new LevelMechanic_1.RecycleSpecialPieceMechanic(r, h, M; this.AxM(M), i.Tip);
                            3 == M ? t = this.UxM(e, t, _) : c = this.UxM(e, c, _);
                            break;
                        default:
                            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "未知关卡机制类型 EnvType", ["Id", r], ["EnvType", i.Type])
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "关卡机制缺失: MatchThreeEnviroment", ["Id", r])
            }
            t && a.push(t), c && a.push(c)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "关卡机制缺失: MatchThreeGameplay", ["Id", e]);
        return a
    }
    static UxM(e, a, t)
    {
        var c;
        return a ? (a = (c = t.MountRound < a.MountRound ? t : a) === t ? a : t, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[SelectEarliestRecycleMechanic] 同类型持续天气重复配置，忽略非最早挂载项", ["Level", e], ["TargetType", t.TargetType], ["KeptEnvId", c.EnvId], ["KeptMountRound", c.MountRound], ["IgnoredEnvId", a.EnvId], ["IgnoredMountRound", a.MountRound]), c) : t
    }
    static AxM(e)
    {
        return 3 === e ? [new IMechanicContext_1.CellZone(1, 5, 1, 6), new IMechanicContext_1.CellZone(0, MatchThreeGameplayDefine_1.ROWS - 1, 0, MatchThreeGameplayDefine_1.COLS - 1)] : [new IMechanicContext_1.CellZone(0, 1, 1, 6), new IMechanicContext_1.CellZone(0, 3, 0, MatchThreeGameplayDefine_1.COLS - 1), new IMechanicContext_1.CellZone(0, 5, 0, MatchThreeGameplayDefine_1.COLS - 1)]
    }
}
exports.LevelMechanicProvider = LevelMechanicProvider;
//# sourceMappingURL=LevelMechanicProvider.js.map
