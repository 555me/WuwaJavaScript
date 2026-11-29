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
        this.rzS.add(e)
    }
    static UnregisterConfigChanged(e)
    {
        this.rzS.delete(e)
    }
    static ozS()
    {
        for (const e of this.rzS) e()
    }
    static get MovementPredictMode()
    {
        return this.nzS
    }
    static set MovementPredictMode(e)
    {
        this.nzS !== e && ((this.nzS = e) ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.EnableKuroPredictMotion 3") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "a.EnableKuroPredictMotion 0"); this.ozS())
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
        this.ftc !== e && (this.ftc = e; this.ozS())
    }
    static get EnabledKuroParallel()
    {
        return this.rM1 && !this.nzS
    }
    static set EnabledKuroParallel(e)
    {
        this.rM1 !== e && (this.rM1 = e; this.ozS())
    }
    static get EnabledKawaiiParallel()
    {
        return this.yU1
    }
    static set EnabledKawaiiParallel(e)
    {
        this.yU1 !== e && (this.yU1 = e; this.ozS())
    }
    static get EnabledFacingUpdateOnAddMove()
    {
        return this.szS
    }
    static set EnabledFacingUpdateOnAddMove(e)
    {
        this.szS = e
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
}(exports.UeTickManageDefine = UeTickManageDefine).rzS = new Set;
UeTickManageDefine.nzS = !1;
UeTickManageDefine.dtc = !0;
UeTickManageDefine.ftc = !0;
UeTickManageDefine.rM1 = !0;
UeTickManageDefine.yU1 = !1;
UeTickManageDefine.szS = !1;
UeTickManageDefine.gU = !1;
UeTickManageDefine.dGl = !1;
//# sourceMappingURL=UeTickManageDefine.js.map
