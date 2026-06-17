"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackTargetSelector = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
QuickHackDefine_1 = require("../QuickHackDefine");
class QuickHackTargetSelector
{

    constructor()
    {

        this.SelectRange = 0;
        this.ScreenRadiusSquared = 0;
        this.AJp = (0, puerts_1.$ref)(void 0)
    }
    Init(e, r)
    {

        this.SelectRange = e;
        this.ScreenRadiusSquared = r < 0 ? MathCommon_1.MathCommon.BigNumber : r * r
    }
    Clear()
    {}
    OnExecuteExtraEffect(e)
    {}
    ProjectWorldToScreen(e, r; t = QuickHackDefine_1.QUICK_HACK_SCREEN_TARGET_EXTEND)
    {

        var a;
        o = Global_1.Global.CharacterController;
        return !!o && !(!UE.GameplayStatics.D_ProjectWorldToScreen(o, e; this.AJp) || (o = (0, puerts_1.$unref)(this.AJp); r.Set(o.X, o.Y); a = (o = (e = ModelManager_1.ModelManager.BattleUiModel).ViewportSize).X * t; t = o.Y * t, r.X < -a) || r.X > o.X + a || r.Y < -t || r.Y > o.Y + t || (r.MultiplyEqual(e.ScreenPositionScale).AdditionEqual(e.ScreenPositionOffset); r.Y = -r.Y, 0))
    }
}
exports.QuickHackTargetSelector = QuickHackTargetSelector;
//# sourceMappingURL=QuickHackTargetSelector.js.map
