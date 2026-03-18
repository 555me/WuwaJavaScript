"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayInputMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiNavigationLogic_1 = require("../../../../../UiNavigation/New/UiNavigationLogic"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr"),
    DropCatchGameplayInput_1 = require("./DropCatchGameplayInput");
class DropCatchGameplayInputMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.BWg = new Map, this.rmC = 0
    }
    Init() {
        this.Reset(), this.kWg()
    }
    Reset() {
        this.GWg()
    }
    Set(i, e, t) {
        var a = this.BWg.get(i);
        a ? a.Set(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i])
    }
    Get(i, e) {
        var t = this.BWg.get(i);
        return t ? t.Get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i]), e)
    }
    Delete(i, e) {
        var t = this.BWg.get(i);
        t ? t.Delete(e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i])
    }
    Destroy() {
        this.GWg()
    }
    kWg() {
        this.FWg(0)
    }
    GWg() {
        this.NWg(0)
    }
    FWg(i) {
        const e = new DropCatchGameplayInput_1.DropCatchGameplayInput;
        e.Init(i => {
            void 0 === i ? this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(0) : 0 === i && this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(e.Get(0))
        }), this.BWg.set(i, e)
    }
    NWg(i) {
        this.BWg.delete(i)
    }
    OnReadyTick(i) {
        this.BWg.get(0)?.OnTick()
    }
    OnTick(i) {
        for (const e of this.BWg.values()) e.OnTick();
        0 < this.rmC && (this.rmC -= i, this.rmC <= 0) && this.omC()
    }
    SetMoveDirectionCommand(i, e) {
        this.rmC = (e ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Set(0, 2, i)
    }
    omC() {
        this.rmC = 0, this.Delete(0, 2)
    }
    ReleaseMoveInputAction() {
        UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.Ui方向左), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.Ui方向右), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.UI左摇杆左), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.UI左摇杆右)
    }
}
exports.DropCatchGameplayInputMgr = DropCatchGameplayInputMgr;
//# sourceMappingURL=DropCatchGameplayInputMgr.js.map