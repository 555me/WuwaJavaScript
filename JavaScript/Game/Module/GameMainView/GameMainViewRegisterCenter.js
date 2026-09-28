"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameMainViewRegisterCenter = void 0;
const DangoBrawlMainViewProxy_1 = require("./DangoBrawl/DangoBrawlMainViewProxy");
GameMainViewStorage_1 = require("./GameMainViewStorage");
KurotatoMainViewProxy_1 = require("./Kurotato/KurotatoMainViewProxy");
MotorcycleArrowMainViewProxy_1 = require("./MotorArrow/MotorcycleArrowMainViewProxy");
PinballBattleMainViewProxy_1 = require("./PinballBattle/PinballBattleMainViewProxy");
SpringManorMainViewProxy_1 = require("./SpringManor/SpringManorMainViewProxy");
SurvivorsRogueMainViewProxy_1 = require("./SurvivorsRogue/SurvivorsRogueMainViewProxy");
TrapDefenseMainViewProxy_1 = require("./TrapDefense/TrapDefenseMainViewProxy");
class GameMainViewRegisterCenter
{
    static Init()
    {
        GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(37, TrapDefenseMainViewProxy_1.TrapDefenseMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(41, SurvivorsRogueMainViewProxy_1.SurvivorsRogueMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(58, DangoBrawlMainViewProxy_1.DangoBrawlMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(44, MotorcycleArrowMainViewProxy_1.MotorcycleArrowMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(51, KurotatoMainViewProxy_1.KurotatoMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfo(45, PinballBattleMainViewProxy_1.PinballBattleMainViewProxy), GameMainViewStorage_1.GameMainViewStorage.RegisterMainViewInfoWorldInstance(2, SpringManorMainViewProxy_1.SpringManorMainViewProxy)
    }
}
exports.GameMainViewRegisterCenter = GameMainViewRegisterCenter;
//# sourceMappingURL=GameMainViewRegisterCenter.js.map
