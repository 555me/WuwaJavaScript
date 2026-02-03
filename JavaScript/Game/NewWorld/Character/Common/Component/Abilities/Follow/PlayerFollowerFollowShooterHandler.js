"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.playerFollowerFollowShooterHandlerFactory = exports.PlayerFollowerFollowShooterHandlerFactory = exports.PlayerFollowerFollowShooterHandler = exports.RegardAsFollowShooterHandler = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    PriorityQueue_1 = require("../../../../../../../Core/Container/PriorityQueue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain"),
    WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask"),
    FollowUtils_1 = require("./FollowUtils"),
    IFollow_1 = require("./IFollow");
class RegardAsFollowShooterHandler extends ResponsibilityChain_1.AbstractHandler {
    CanHandle(e) {
        return FollowUtils_1.FollowUtils.IsFollowShooter(e.EntityHandle)
    }
    ExecuteProcessing(e) {
        e.OutPlayerFollowerHandlerType = IFollow_1.EPlayerFollowerHandlerType.FollowShooter
    }
    ShouldStop(e) {
        return !1
    }
    ExecuteStopping(e) {}
}
exports.RegardAsFollowShooterHandler = RegardAsFollowShooterHandler;
class PlayerFollowerFollowShooterHandler extends IFollow_1.PlayerFollowerSwallowHandler {
    constructor(e) {
        super(), this.rzf = 0, this.bHa = void 0, this.j8 = 0, this.OHa = void 0, this.xtg = void 0, this.kHa = void 0, this.ozf = new PriorityQueue_1.PriorityQueue(IFollow_1.PlayerFollowerInfo.Compare), this.j8 = e, this.bHa = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId()
    }
    AddFollowerReceiver() {
        return {
            ReceiveExecute: e => {
                this.ozf.Push(e)
            }
        }
    }
    FlushFollowerReceiver() {
        return {
            ReceiveExecute: () => {
                var e;
                this.ozf.Empty ? this.NHa() : ((e = this.ozf.Top).CreatureDataId !== this.rzf && (this.NHa(), this.Btg(e.CreatureDataId)), this.ozf.Clear())
            }
        }
    }
    HasFollower(e) {
        return this.rzf === e
    }
    OnClear() {
        this.NHa(), this.ozf.Clear()
    }
    Btg(o) {
        this.kHa?.Cancel(), this.kHa = void 0, this.kHa = WaitEntityTask_1.WaitEntityTask.Create("PlayerFollowerFollowShooterHandler.WaitFollower", o, e => {
            this.kHa = void 0, e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(o))?.Valid && FollowUtils_1.FollowUtils.IsFollowShooter(e) && this.FHa(o, e)
        }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)
    }
    FHa(e, o) {
        this.rzf = e, this.nzf(e, o)
    }
    async nzf(e, o) {
        var t = o.Entity?.GetComponent(235);
        t && (await t.LoadPromise?.Promise, o.Valid) && e === this.rzf && (this.OHa = o, this.xtg = t, this.bHa) && (t.Possessed(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerPossessed, o))
    }
    NHa() {
        this.kHa?.Cancel(), this.kHa = void 0, this.xtg && this.bHa && (this.xtg.UnPossessed(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed)), this.rzf = 0, this.OHa = void 0, this.xtg = void 0
    }
    SetFollowShooterEnable(e, o, t = "") {
        return this.xtg ? this.xtg.SetEnable(e, o, t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 72, "SetFollowShooterEnable: CurrentFollower is undefined", ["Reason", t], ["PlayerId", this.j8]), !1)
    }
    GetFollowShooter() {
        return this.OHa
    }
    IsFollowShooterEnable() {
        return !!this.xtg?.GetEnable()
    }
    AddFollowShooterCustomEntityId(e, o) {
        ModelManager_1.ModelManager.BulletModel.SetCustomBulletAttacker(e, o)
    }
    RemoveFollowShooterCustomEntityId(e) {
        return ModelManager_1.ModelManager.BulletModel.RemoveCustomBulletAttacker(e)
    }
    GetFollowShooterCustomEntityId(e) {
        return ModelManager_1.ModelManager.BulletModel.GetCustomBulletAttacker(e)
    }
}
exports.PlayerFollowerFollowShooterHandler = PlayerFollowerFollowShooterHandler;
class PlayerFollowerFollowShooterHandlerFactory {
    Create(e) {
        return new PlayerFollowerFollowShooterHandler(e)
    }
}
exports.PlayerFollowerFollowShooterHandlerFactory = PlayerFollowerFollowShooterHandlerFactory, exports.playerFollowerFollowShooterHandlerFactory = new PlayerFollowerFollowShooterHandlerFactory;
//# sourceMappingURL=PlayerFollowerFollowShooterHandler.js.map