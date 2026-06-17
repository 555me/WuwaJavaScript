"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayTimeMgr = void 0;
const IQuest_1 = require("../../../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayTimeMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.XKg = 0, this.oUe = 0, this.b2o = 0
    }
    Init() {
        var e = this.Context.GetProxy()
            .GetGameplayConfig();
        this.oUe = (e?.GameplayTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond, this.XKg = 0, this
            .UpdateTime(0)
    }
    OnTick(e) {
        this.UpdateTime(e), this.YKg()
    }
    YKg() {
        this.b2o <= 0 && (this.Context.GetProxy()
            .SettleGameplay(1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnArcadeGameplayFinish, IQuest_1.EArcadeGameplayType.DropCatch, this.Context.GetProxy()
                .GetCurGameplayId()))
    }
    UpdateTime(e) {
        this.XKg += e, this.b2o = Math.max(0, this.oUe - this.XKg), this.Context.GetProxy()
            .GetGameplayView()
            ?.UpdateRemainTime()
    }
    GetTime() {
        return this.XKg
    }
    GetRemainingTime() {
        return this.b2o
    }
    AddTime(e) {
        this.oUe += e * TimeUtil_1.TimeUtil.InverseMillisecond, this.Context.GetProxy()
            .GetGameplayViewModel()
            ?.AddAddTime(e)
    }
}
exports.DropCatchGameplayTimeMgr = DropCatchGameplayTimeMgr;
//# sourceMappingURL=DropCatchGameplayTimeMgr.js.map
