"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetNpcGroupPerform = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    HoldingHandsController_1 = require("../../Module/HoldHands/HoldingHandsController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetNpcGroupPerform extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.nx = void 0
    }
    ExecuteNew(e, r) {
        this.OPt = e, this.nx = r;
        var t = this.OPt.PerformType;
        if (t && t.Follower) {
            var o = t.Initiator.Initiator;
            switch (o.Type) {
                case 1:
                    return o.EntityId ? (this.CreateWaitEntityTask([t.Follower, o.EntityId]), void this.FinishExecute(!0)) : void this.FinishExecute(!1);
                case 0:
                    return this.CreateWaitEntityTask(t.Follower), void this.FinishExecute(!0);
                default:
                    this.FinishExecute(!1)
            }
        } else this.FinishExecute(!1)
    }
    ExecuteWhenEntitiesReady() {
        var e = this.OPt,
            r = this.nx;
        e && r ? (e = this.f7u(e, r), this.FinishExecute(e)) : this.FinishExecute(!1)
    }
    f7u(e, r) {
        var t, o = e.PerformType,
            s = this.g7u(o.Initiator.Initiator),
            a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o.Follower);
        return s ? a ? (o = o.Initiator.HandType, t = e.IsWaitActionFinish, HoldingHandsController_1.HoldingHandsController.RequestHoldHands(e.Key, s, a, o, t, !0, "关卡行为"), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 82, "[LevelEventSetNpcGroupPerform] 无法获取牵手目标"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 82, "[LevelEventSetNpcGroupPerform] 无法获取牵手发起者"), !1)
    }
    g7u(e) {
        switch (e.Type) {
            case 1:
                return ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityId);
            case 0:
                return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            default:
                return
        }
    }
}
exports.LevelEventSetNpcGroupPerform = LevelEventSetNpcGroupPerform;
//# sourceMappingURL=LevelEventSetNpcGroupPerform.js.map