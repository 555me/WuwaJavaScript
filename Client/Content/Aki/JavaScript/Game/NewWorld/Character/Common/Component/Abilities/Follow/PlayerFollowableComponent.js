"use strict";
var PlayerFollowableComponent_1, __decorate = this && this.__decorate || function(e, o, l, r) {
    var t, a = arguments.length,
        n = a < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, l) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, o, l, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(t = e[i]) && (n = (a < 3 ? t(n) : 3 < a ? t(o, l, n) : t(o, l)) || n);
    return 3 < a && n && Object.defineProperty(o, l, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerFollowableComponent = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GameCommand_1 = require("../../../../../../Utils/Command/GameCommand"),
    FollowFunctionLibrary_1 = require("./FollowFunctionLibrary"),
    IFollow_1 = require("./IFollow"),
    PlayerFollowerFollowShooterHandler_1 = require("./PlayerFollowerFollowShooterHandler"),
    PlayerFollowerVehicleHandler_1 = require("./PlayerFollowerVehicleHandler"),
    getHandlerTypeChain = new PlayerFollowerFollowShooterHandler_1.RegardAsFollowShooterHandler;
getHandlerTypeChain.SetNext(new PlayerFollowerVehicleHandler_1.RegardAsVehicleHandler);
let PlayerFollowableComponent = PlayerFollowableComponent_1 = class PlayerFollowableComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.qHa = void 0, this.N8f = void 0, this.j8 = 0, this.CommandInvoker = void 0
    }
    GetOrCreateHandlerByCreatureDataId(e) {
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        if (o) {
            o = new IFollow_1.EntityHandleParameterContext(o);
            if (getHandlerTypeChain.Handle(o), void 0 !== o.OutPlayerFollowerHandlerType) return this.GetOrCreateHandler(o.OutPlayerFollowerHandlerType);
            Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 72, "[PlayerFollowableComponent] UpdatePlayerFollowers 无handler类型", ["CreatureDataId", e])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 72, "[PlayerFollowableComponent] UpdatePlayerFollowers 无实体Handle", ["CreatureDataId", e])
    }
    GetOrCreateHandler(e) {
        if (this.N8f?.has(e)) return this.N8f.get(e);
        var o = PlayerFollowableComponent_1.H8f.get(e);
        if (o) {
            o = o.Create(this.j8);
            if (o) return this.N8f?.set(e, o), o
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 72, "[PlayerFollowableComponent] UpdatePlayerFollowers handler工厂旷工", ["HandlerType", e])
    }
    OnInitData() {
        super.OnInitData(), this.qHa = new Map, this.N8f = new Map, this.CommandInvoker = new GameCommand_1.CommandInvoker;
        var e = this.Entity.CheckGetComponent(0);
        this.j8 = e?.GetPlayerId() ?? 0;
        for (const o of PlayerFollowableComponent_1.H8f.keys()) this.GetOrCreateHandler(o);
        e = e?.PlayerFollowersInfo?.OI_;
        return e && this.UpdatePlayerFollowers(e), !0
    }
    OnClear() {
        if (this.qHa?.clear(), this.qHa = void 0, this.N8f)
            for (const e of this.N8f.values()) e.OnClear();
        return this.CommandInvoker?.ClearAllCommand(), this.CommandInvoker = void 0, this.N8f?.clear(), this.N8f = void 0, super.OnClear()
    }
    UpdatePlayerFollowers(e) {
        if (this.qHa && this.N8f) {
            this.CommandInvoker?.ClearAllCommand();
            for (const s of e) {
                var o = MathUtils_1.MathUtils.LongToNumber(s.F4n);
                if (o <= 0) {
                    if (this.qHa.has(s.h5n)) {
                        var l = this.qHa.get(s.h5n),
                            r = (this.qHa.delete(s.h5n), GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(l));
                        for (const h of this.N8f.values()) r.AddReceiver(h.RemoveFollowerReceiver());
                        this.CommandInvoker?.SubmitCommand(r, !1)
                    }
                } else this.qHa.set(s.h5n, o)
            }
            for (var [t, a] of this.qHa) {
                var t = IFollow_1.playerFollowerPriority.get(t),
                    n = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(new IFollow_1.PlayerFollowerInfo(a, t));
                for (const w of this.N8f.values()) n.AddReceiver(w.AddFollowerReceiver());
                this.CommandInvoker?.SubmitCommand(n, !1)
            }
            var i = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers();
            for (const F of this.N8f.values()) i.AddReceiver(F.FlushFollowerReceiver());
            this.CommandInvoker?.SubmitCommand(i, !1), this.CommandInvoker?.ExecuteAllCommand()
        }
    }
    GetFollower() {
        return FollowFunctionLibrary_1.FollowFunctionLibrary.GetPlayerFollowShooter(this.j8)
    }
    IsFollowerEnable() {
        return FollowFunctionLibrary_1.FollowFunctionLibrary.IsFollowShooterEnable(this.j8)
    }
    SetFollowerEnable(e) {
        FollowFunctionLibrary_1.FollowFunctionLibrary.SetPlayerFollowShooterEnable(this.j8, e)
    }
};
PlayerFollowableComponent.H8f = new Map([
    [IFollow_1.EPlayerFollowerHandlerType.FollowShooter, PlayerFollowerFollowShooterHandler_1.playerFollowerFollowShooterHandlerFactory],
    [IFollow_1.EPlayerFollowerHandlerType.Vehicle, PlayerFollowerVehicleHandler_1.playerFollowerVehicleHandlerFactory]
]), PlayerFollowableComponent = PlayerFollowableComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(237)], PlayerFollowableComponent), exports.PlayerFollowableComponent = PlayerFollowableComponent;
//# sourceMappingURL=PlayerFollowableComponent.js.map