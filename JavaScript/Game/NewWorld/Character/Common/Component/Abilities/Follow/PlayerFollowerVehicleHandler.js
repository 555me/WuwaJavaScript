"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.playerFollowerVehicleHandlerFactory = exports.PlayerFollowerVehicleHandlerFactory = exports
    .PlayerFollowerVehicleHandler = exports.RegardAsVehicleHandler = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    IComponent_1 = require("../../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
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
        super(...arguments), this.azf = new Set, this.qtg = new Map, this.vlg = new Map
    }
    GetPlayerFollowVehicle(e) {
        for (const r of this.azf) {
            var o = (ModelManager_1.ModelManager.CreatureModel.GetEntity(r)
                    ?.Entity?.GetComponent(0))
                ?.GetPbEntityInitData();
            if (o)
                if ((0, IComponent_1.getComponent)(o.ComponentsData, "BaseInfoComponent")
                    ?.Category.VehicleType === e) return r
        }
    }
    HasFollower(e) {
        return this.azf.has(e)
    }
    AddFollowerReceiver() {
        return {
            ReceiveExecute: o => {
                var e = WaitEntityTask_1.WaitEntityTask.Create("PlayerFollowerVehicleHandler.AddFollower", o
                    .CreatureDataId, e => {
                        this.qtg.delete(o.CreatureDataId), e && (e = ModelManager_1.ModelManager
                                .CreatureModel.GetEntity(o.CreatureDataId))
                            ?.EntityType === Protocol_1.Aki.Protocol.kks.HI_ && (this.azf.add(o
                                .CreatureDataId), this.ylg(e))
                    }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0);
                e && this.qtg.set(o.CreatureDataId, e)
            }
        }
    }
    RemoveFollowerReceiver() {
        return {
            ReceiveExecute: e => {
                this.azf.delete(e), this.Slg(e);
                var o = this.qtg.get(e);
                o && (o.Cancel(), this.qtg.delete(e))
            }
        }
    }
    OnClear() {
        this.azf.clear(), this.qtg.forEach(e => {
            e.Cancel()
        }), this.qtg.clear()
    }
    ylg(e) {
        var o;
        e && (o = e?.Entity?.GetComponent(0)
                ?.GetPbEntityInitData()) && (o = (0, IComponent_1.getComponent)(o.ComponentsData,
                    "BaseInfoComponent")
                ?.Category.VehicleType) && (this.vlg.set(e.CreatureDataId, o), "Motorcycle" === o) &&
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheStateNotify, 0, !0)
    }
    Slg(e) {
        var o = this.vlg.get(e);
        o && ("Motorcycle" === o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSetBattleUiChildCacheStateNotify, 0, !1), this.vlg.delete(e))
    }
}
exports.PlayerFollowerVehicleHandler = PlayerFollowerVehicleHandler;
class PlayerFollowerVehicleHandlerFactory {
    Create(e) {
        return new PlayerFollowerVehicleHandler
    }
}
exports.PlayerFollowerVehicleHandlerFactory = PlayerFollowerVehicleHandlerFactory, exports
    .playerFollowerVehicleHandlerFactory = new PlayerFollowerVehicleHandlerFactory;
//# sourceMappingURL=PlayerFollowerVehicleHandler.js.map
