"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.playerFollowerFollowShooterHandlerFactory = exports.PlayerFollowerFollowShooterHandlerFactory = exports.PlayerFollowerFollowShooterHandler = exports.RegardAsFollowShooterHandler = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    PriorityQueue_1 = require("../../../../../../../Core/Container/PriorityQueue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GameCommand_1 = require("../../../../../../Utils/Command/GameCommand"),
    ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain"),
    WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask"),
    FollowFunctionLibrary_1 = require("./FollowFunctionLibrary"),
    IFollow_1 = require("./IFollow");
class RegardAsFollowShooterHandler extends ResponsibilityChain_1.AbstractHandler {
    CanHandle(e) {
        return FollowFunctionLibrary_1.FollowFunctionLibrary.IsFollowShooter(e.EntityHandle)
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
        super(), this.j8f = 0, this.bHa = void 0, this.j8 = 0, this.OHa = void 0, this.MHf = void 0, this.kHa = void 0, this.$8f = new PriorityQueue_1.PriorityQueue(IFollow_1.PlayerFollowerInfo.Compare), this.CommandInvoker = new GameCommand_1.CommandInvoker, this.j8 = e, this.bHa = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId()
    }
    AddFollowerReceiver() {
        return {
            ReceiveExecute: e => {
                this.$8f.Push(e)
            }
        }
    }
    FlushFollowerReceiver() {
        return {
            ReceiveExecute: () => {
                var e;
                this.$8f.Empty ? this.NHa() : ((e = this.$8f.Top).CreatureDataId !== this.j8f && (this.NHa(), this.EHf(e.CreatureDataId)), this.$8f.Clear())
            }
        }
    }
    HasFollower(e) {
        return this.j8f === e
    }
    OnClear() {
        this.NHa(), this.$8f.Clear()
    }
    EHf(o) {
        this.kHa?.Cancel(), this.kHa = void 0, this.kHa = WaitEntityTask_1.WaitEntityTask.Create("PlayerFollowerFollowShooterHandler.WaitFollower", o, e => {
            this.kHa = void 0, e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(o))?.Valid && FollowFunctionLibrary_1.FollowFunctionLibrary.IsFollowShooter(e) && this.FHa(o, e)
        }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)
    }
    FHa(e, o) {
        this.j8f = e, this.W8f(e, o)
    }
    async W8f(e, o) {
        var t = o.Entity?.GetComponent(234);
        t && (await t.LoadPromise?.Promise, o.Valid) && e === this.j8f && (this.OHa = o, this.MHf = t, this.bHa) && (t.Possessed(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerPossessed, o))
    }
    NHa() {
        this.kHa?.Cancel(), this.kHa = void 0, this.MHf && this.bHa && (this.MHf.UnPossessed(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed)), this.j8f = 0, this.OHa = void 0, this.MHf = void 0
    }
    SetFollowShooterEnable(e, o = "") {
        this.MHf ? this.MHf?.SetEnable(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 72, "SetFollowShooterEnable: CurrentFollower is undefined", ["Reason", o], ["PlayerId", this.j8])
    }
    GetFollowShooter() {
        return this.OHa
    }
    IsFollowShooterEnable() {
        return !!this.MHf?.GetEnable()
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