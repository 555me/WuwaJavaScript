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

        this.zfp = void 0;
        this.Jfp = void 0;
        this.Zfp = !1;
        this.mC = Rotator_1.Rotator.Create(0, 0, 0)
    }
    Init(t)
    {

        this.zfp = t;
        this.Jfp = t.GetRootActor()
    }
    Destroy()
    {

        this.zfp = void 0;
        this.Jfp = void 0
    }
    Update(t, i)
    {

        PinballBattleLaunchDirectionController.L1r.Start();
        let o = void 0;
        t?.IsShowLaunchDirection ? o = t : i?.IsShowLaunchDirection && (o = i), o ? this.eCp(!0, o.LaunchStartPoint, o.LaunchRotation) : this.eCp(!1), PinballBattleLaunchDirectionController.L1r.Stop()
    }
    eCp(t, i, o)
    {

        t && void 0 !== i && void 0 !== o && (this.mC.Yaw = o; this.Jfp?.K2_SetActorLocationAndRotation(i; this.mC.ToUeRotator(), !1, void 0, !0));
        this.Zfp !== t && ((this.Zfp = t) ? this.zfp?.Show() : this.zfp?.Hide())
    }
}(exports.PinballBattleLaunchDirectionController = PinballBattleLaunchDirectionController).L1r = Stats_1.Stat.Create("PinballBattleLaunchDirectionController.Update");
//# sourceMappingURL=PinballBattleLaunchDirectionController.js.map
