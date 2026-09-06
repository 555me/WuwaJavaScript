"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PieceComponentFactory = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
MatchThreeConfig_1 = require("../../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../../MatchThreeGameplayDefine");
AdjacentBreakComponent_1 = require("./AdjacentBreakComponent");
BlockComponent_1 = require("./BlockComponent");
BombComponent_1 = require("./BombComponent");
ChainComponent_1 = require("./ChainComponent");
ChargeGainComponent_1 = require("./ChargeGainComponent");
ClearableComponent_1 = require("./ClearableComponent");
CrossClearComponent_1 = require("./CrossClearComponent");
FallableComponent_1 = require("./FallableComponent");
HealthComponent_1 = require("./HealthComponent");
LandRemoveComponent_1 = require("./LandRemoveComponent");
MatchableComponent_1 = require("./MatchableComponent");
SwappableComponent_1 = require("./SwappableComponent");
TurnGainComponent_1 = require("./TurnGainComponent");
UltimateComponent_1 = require("./UltimateComponent");
class PieceComponentFactory
{
    static Create(e)
    {
        var n = MatchThreeConfig_1.MatchThreeConfig.GetComponentConfig(e);
        if (n) switch (n.Type)
        {
            case 1:
                return new FallableComponent_1.FallableComponent;
            case 2:
                return new SwappableComponent_1.SwappableComponent;
            case 12:
                return new BlockComponent_1.BlockComponent;
            case 6:
                return new LandRemoveComponent_1.LandRemoveComponent;
            case 4:
                return new UltimateComponent_1.UltimateComponent;
            case 9:
                return new CrossClearComponent_1.CrossClearComponent;
            case 14:
                return new ClearableComponent_1.ClearableComponent;
            case 10:
                return new MatchableComponent_1.MatchableComponent;
            case 5:
                return new AdjacentBreakComponent_1.AdjacentBreakComponent;
            case 15:
                return new HealthComponent_1.HealthComponent(n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_HEALTH_COUNT] ?? 0);
            case 8:
                return new ChargeGainComponent_1.ChargeGainComponent(n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_CHARGER_GAIN_ENERGY] ?? 0);
            case 7:
                return new TurnGainComponent_1.TurnGainComponent(n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_HOURGLASS_GAIN_TURNS] ?? 0);
            case 3:
                return new BombComponent_1.BombComponent(n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_BOMB_ROWS] ?? 0, n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_BOMB_COLS] ?? 0);
            case 13:
                return new ChainComponent_1.ChainComponent(n.Params[MatchThreeGameplayDefine_1.COMPONENT_PARAM_CHAIN_LIVES] ?? 0);
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "未知组件类型", ["type", n.Type], ["Id", e]))
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "组件配置缺失", ["Id", e])
    }
    static GetComponentType(e)
    {
        return e instanceof FallableComponent_1.FallableComponent ? 1 : e instanceof SwappableComponent_1.SwappableComponent ? 2 : e instanceof BlockComponent_1.BlockComponent ? 12 : e instanceof LandRemoveComponent_1.LandRemoveComponent ? 6 : e instanceof UltimateComponent_1.UltimateComponent ? 4 : e instanceof CrossClearComponent_1.CrossClearComponent ? 9 : e instanceof ClearableComponent_1.ClearableComponent ? 14 : e instanceof MatchableComponent_1.MatchableComponent ? 10 : e instanceof AdjacentBreakComponent_1.AdjacentBreakComponent ? 5 : e instanceof HealthComponent_1.HealthComponent ? 15 : e instanceof ChargeGainComponent_1.ChargeGainComponent ? 8 : e instanceof TurnGainComponent_1.TurnGainComponent ? 7 : e instanceof BombComponent_1.BombComponent ? 3 : e instanceof ChainComponent_1.ChainComponent ? 13 : 0
    }
}
exports.PieceComponentFactory = PieceComponentFactory;
//# sourceMappingURL=PieceComponentFactory.js.map
