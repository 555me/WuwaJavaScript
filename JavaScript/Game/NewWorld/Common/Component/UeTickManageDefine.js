"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UeTickManageDefine = void 0;
const UE = require("ue");
GlobalData_1 = require("../../../GlobalData");
class UeTickManageDefine
{
    static RegisterConfigChanged(e)
    {
        this.A3S.add(e)
    }
    static UnregisterConfigChanged(e)
    {
        this.A3S.delete(e)
    }
    static D3S()
    {
        for (const e of this.A3S) e()
    }
    static get MovementPredictMode()
    {
        return this.U3S
    }
    static set MovementPredictMode(e)
    {
        this.U3S !== e && ((this.U3S = e) ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.EnableKuroPredictMotion 3") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.EnableKuroPredictMotion 0"); this.D3S())
    }
    static get EnabledMovementParallel()
    {
        return this.dtc
    }
    static set EnabledMovementParallel(e)
    {
        this.dtc = e
    }
    static get EnabledNewSkelTickTiming()
    {
        return this.ftc
    }
    static set EnabledNewSkelTickTiming(e)
    {
        this.ftc !== e && (this.ftc = e; this.D3S())
    }
    static get EnabledKuroParallel()
    {
        return this.rM1 && !this.U3S
    }
    static set EnabledKuroParallel(e)
    {
        this.rM1 !== e && (this.rM1 = e; this.D3S())
    }
    static get EnabledKawaiiParallel()
    {
        return this.yU1
    }
    static set EnabledKawaiiParallel(e)
    {
        this.yU1 !== e && (this.yU1 = e; this.D3S())
    }
    static get EnabledFacingUpdateOnAddMove()
    {
        return this.x3S
    }
    static set EnabledFacingUpdateOnAddMove(e)
    {
        this.x3S = e
    }
    static get MainRoleParallel()
    {
        return this.gU || (this.MainRoleParallel = !0);
        this.dGl
    }
    static set MainRoleParallel(e)
    {
        this.dGl = e;
        this.gU = !0
    }
}(exports.UeTickManageDefine = UeTickManageDefine).A3S = new Set;
UeTickManageDefine.U3S = !1;
UeTickManageDefine.dtc = !0;
UeTickManageDefine.ftc = !0;
UeTickManageDefine.rM1 = !0;
UeTickManageDefine.yU1 = !1;
UeTickManageDefine.x3S = !1;
UeTickManageDefine.gU = !1;
UeTickManageDefine.dGl = !1;
//# sourceMappingURL=UeTickManageDefine.js.map
