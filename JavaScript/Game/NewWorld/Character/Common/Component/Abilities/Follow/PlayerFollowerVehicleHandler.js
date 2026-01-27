"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.playerFollowerVehicleHandlerFactory = exports.PlayerFollowerVehicleHandlerFactory = exports.PlayerFollowerVehicleHandler = exports.RegardAsVehicleHandler = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    IComponent_1 = require("../../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GameCommand_1 = require("../../../../../../Utils/Command/GameCommand"),
    ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain"),
    WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask"),
    IFollow_1 = require("./IFollow");
class RegardAsVehicleHandler extends ResponsibilityChain_1.AbstractHandler {
    CanHandle(e) {
        return e.EntityHandle.EntityType === Protocol_1.Aki.Protocol.kks.HI_
    }
    ExecuteProcessing(e) {
        e.OutPlayerFollowerHandlerType = IFollow_1.EPlayerFollowerHandlerType.Vehicle
    }
    ShouldStop(e) {
        return !1
    }
    ExecuteStopping(e) {}
}
exports.RegardAsVehicleHandler = RegardAsVehicleHandler;
class PlayerFollowerVehicleHandler extends IFollow_1.PlayerFollowerSwallowHandler {
    constructor() {
        super(...arguments), this.Q8f = new Set, this.IHf = new Map, this.MKf = new Map, this.CommandInvoker = new GameCommand_1.CommandInvoker
    }
    GetPlayerFollowVehicle(e) {
        for (const r of this.Q8f) {
            var o = (ModelManager_1.ModelManager.CreatureModel.GetEntity(r)?.Entity?.GetComponent(0))?.GetPbEntityInitData();
            if (o)
                if ((0, IComponent_1.getComponent)(o.ComponentsData, "BaseInfoComponent")?.Category.VehicleType === e) return r
        }
    }
    HasFollower(e) {
        return this.Q8f.has(e)
    }
    AddFollowerReceiver() {
        return {
            ReceiveExecute: o => {
                var e = WaitEntityTask_1.WaitEntityTask.Create("PlayerFollowerVehicleHandler.AddFollower", o.CreatureDataId, e => {
                    this.IHf.delete(o.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(o.CreatureDataId))?.EntityType === Protocol_1.Aki.Protocol.kks.HI_ && (this.Q8f.add(o.CreatureDataId), this.EKf(e))
                }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0);
                e && this.IHf.set(o.CreatureDataId, e)
            }
        }
    }
    RemoveFollowerReceiver() {
        return {
            ReceiveExecute: e => {
                this.Q8f.delete(e), this.IKf(e);
                var o = this.IHf.get(e);
                o && (o.Cancel(), this.IHf.delete(e))
            }
        }
    }
    OnClear() {
        this.Q8f.clear(), this.IHf.forEach(e => {
            e.Cancel()
        }), this.IHf.clear()
    }
    EKf(e) {
        var o;
        e && (o = e?.Entity?.GetComponent(0)?.GetPbEntityInitData()) && (o = (0, IComponent_1.getComponent)(o.ComponentsData, "BaseInfoComponent")?.Category.VehicleType) && (this.MKf.set(e.CreatureDataId, o), "Motorcycle" === o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheStateNotify, 0, !0)
    }
    IKf(e) {
        var o = this.MKf.get(e);
        o && ("Motorcycle" === o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheStateNotify, 0, !1), this.MKf.delete(e))
    }
}
exports.PlayerFollowerVehicleHandler = PlayerFollowerVehicleHandler;
class PlayerFollowerVehicleHandlerFactory {
    Create(e) {
        return new PlayerFollowerVehicleHandler
    }
}
exports.PlayerFollowerVehicleHandlerFactory = PlayerFollowerVehicleHandlerFactory, exports.playerFollowerVehicleHandlerFactory = new PlayerFollowerVehicleHandlerFactory;
//# sourceMappingURL=PlayerFollowerVehicleHandler.js.map