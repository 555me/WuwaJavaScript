"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackTargetSelector = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    QuickHackDefine_1 = require("../QuickHackDefine");
class QuickHackTargetSelector {
    constructor() {
        this.SelectRange = 0, this.ScreenRadiusSquared = 0, this.wc0 = (0, puerts_1.$ref)(void 0)
    }
    Init(e, r) {
        this.SelectRange = e, this.ScreenRadiusSquared = r < 0 ? MathCommon_1.MathCommon.BigNumber : r * r
    }
    Clear() {}
    OnExecuteExtraEffect(e) {}
    ProjectWorldToScreen(e, r, t = QuickHackDefine_1.QUICK_HACK_SCREEN_TARGET_EXTEND_X, a = QuickHackDefine_1
        .QUICK_HACK_SCREEN_TARGET_EXTEND_Y) {
        var i = Global_1.Global.CharacterController;
        return !!i && !(!UE.GameplayStatics.D_ProjectWorldToScreen(i, e, this.wc0) || (i = (0, puerts_1.$unref)(this
                .wc0), r.Set(i.X, i.Y), i = (e = ModelManager_1.ModelManager.BattleUiModel)
            .ViewportSize, r.X < -t) || r.X > i.X + t || r.Y < -a || r.Y > i.Y + a || (r.MultiplyEqual(e
                .ScreenPositionScale)
            .AdditionEqual(e.ScreenPositionOffset), r.Y = -r.Y, 0))
    }
}
exports.QuickHackTargetSelector = QuickHackTargetSelector;
//# sourceMappingURL=QuickHackTargetSelector.js.map
