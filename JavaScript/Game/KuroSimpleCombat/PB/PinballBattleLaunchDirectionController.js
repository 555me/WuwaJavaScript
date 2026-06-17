"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballBattleLaunchDirectionController = void 0;
const Stats_1 = require("../../../Core/Common/Stats");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
class PinballBattleLaunchDirectionController
{
    constructor()
    {
        this.Ppp = void 0;
        this.App = void 0;
        this.Upp = !1;
        this.mC = Rotator_1.Rotator.Create(0, 0, 0)
    }
    Init(t)
    {
        this.Ppp = t;
        this.App = t.GetRootActor()
    }
    Destroy()
    {
        this.Ppp = void 0;
        this.App = void 0
    }
    Update(t, i)
    {
        PinballBattleLaunchDirectionController.L1r.Start();
        let o = void 0;
        t?.IsShowLaunchDirection ? o = t : i?.IsShowLaunchDirection && (o = i), o ? this.Dpp(!0, o.LaunchStartPoint, o.LaunchRotation) : this.Dpp(!1), PinballBattleLaunchDirectionController.L1r.Stop()
    }
    Dpp(t, i, o)
    {
        t && void 0 !== i && void 0 !== o && (this.mC.Yaw = o; this.App?.K2_SetActorLocationAndRotation(i; this.mC.ToUeRotator(), !1, void 0, !0));
        this.Upp !== t && ((this.Upp = t) ? this.Ppp?.Show() : this.Ppp?.Hide())
    }
}(exports.PinballBattleLaunchDirectionController = PinballBattleLaunchDirectionController).L1r = Stats_1.Stat.Create("PinballBattleLaunchDirectionController.Update");
//# sourceMappingURL=PinballBattleLaunchDirectionController.js.map
