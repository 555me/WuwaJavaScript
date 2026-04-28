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
        super(...arguments), this.yKg = new Map, this.ZfC = 0
    }
    Init() {
        this.Reset(), this.SKg()
    }
    Reset() {
        this.IKg()
    }
    Set(i, e, t) {
        var a = this.yKg.get(i);
        a ? a.Set(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i])
    }
    Get(i, e) {
        var t = this.yKg.get(i);
        return t ? t.Get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i]), e)
    }
    Delete(i, e) {
        var t = this.yKg.get(i);
        t ? t.Delete(e) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "InputChannel未注册", ["channel:", i])
    }
    Destroy() {
        this.IKg()
    }
    SKg() {
        this.TKg(0)
    }
    IKg() {
        this.RKg(0)
    }
    TKg(i) {
        const e = new DropCatchGameplayInput_1.DropCatchGameplayInput;
        e.Init(i => {
            void 0 === i ? this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(0) : 1 === i && this.Context.GetProxy().GetGameplayView()?.GetJoystickView()?.SetHandleByDirection(e.Get(0))
        }), this.yKg.set(i, e)
    }
    RKg(i) {
        this.yKg.delete(i)
    }
    OnReadyTick(i) {
        this.yKg.get(0)?.OnTick()
    }
    OnTick(i) {
        for (const e of this.yKg.values()) e.OnTick();
        0 < this.ZfC && (this.ZfC -= i, this.ZfC <= 0) && this.eCC()
    }
    SetMoveDirectionCommand(i, e) {
        this.ZfC = (e ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Set(0, 1, i)
    }
    eCC() {
        this.ZfC = 0, this.Delete(0, 1)
    }
    ReleaseMoveInputAction() {
        UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.Ui方向左), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.Ui方向右), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.UI左摇杆左), UiNavigationLogic_1.UiNavigationLogic.ReleaseInputAction(InputMappingsDefine_1.actionMappings.UI左摇杆右)
    }
}
exports.DropCatchGameplayInputMgr = DropCatchGameplayInputMgr;
//# sourceMappingURL=DropCatchGameplayInputMgr.js.map