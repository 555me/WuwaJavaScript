"use strict";
var PlayerFollowableComponent_1;
__decorate = this && this.__decorate || function (e, o, l, r)
{
    var t;
    a = arguments.length;
    n = a < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, l) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, o, l, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(t = e[i]) && (n = (a < 3 ? t(n) : 3 < a ? t(o, l, n) : t(o, l)) || n);
    return 3 < a && n && Object.defineProperty(o, l, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerFollowableComponent = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GameCommand_1 = require("../../../../../../Utils/Command/GameCommand");
FollowUtils_1 = require("./FollowUtils");
IFollow_1 = require("./IFollow");
PlayerFollowerChairHandler_1 = require("./PlayerFollowerChairHandler");
PlayerFollowerFollowShooterHandler_1 = require("./PlayerFollowerFollowShooterHandler");
PlayerFollowerMechaHandler_1 = require("./PlayerFollowerMechaHandler");
PlayerFollowerVehicleHandler_1 = require("./PlayerFollowerVehicleHandler");
getHandlerTypeChain = new PlayerFollowerFollowShooterHandler_1.RegardAsFollowShooterHandler;
getHandlerTypeChain.SetNext(new PlayerFollowerVehicleHandler_1.RegardAsVehicleHandler).SetNext(new PlayerFollowerChairHandler_1.RegardAsChairHandler).SetNext(new PlayerFollowerMechaHandler_1.RegardAsMechaHandler);
let PlayerFollowableComponent = PlayerFollowableComponent_1 = class PlayerFollowableComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.qHa = void 0;
        this.tzf = void 0;
        this.j8 = 0;
        this.CommandInvoker = void 0
    }
    GetOrCreateHandlerByCreatureDataId(e)
    {
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        if (o)
        {
            o = new IFollow_1.EntityHandleParameterContext(o);
            if (getHandlerTypeChain.Handle(o), void 0 !== o.OutPlayerFollowerHandlerType) return this.GetOrCreateHandler(o.OutPlayerFollowerHandlerType);
            Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 73, "[PlayerFollowableComponent] UpdatePlayerFollowers 无handler类型", ["CreatureDataId", e])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 73, "[PlayerFollowableComponent] UpdatePlayerFollowers 无实体Handle", ["CreatureDataId", e])
    }
    GetOrCreateHandler(e)
    {
        if (this.tzf?.has(e)) return this.tzf.get(e);
        var o = PlayerFollowableComponent_1.rzf.get(e);
        if (o)
        {
            o = o.Create(this.j8);
            if (o) return this.tzf?.set(e, o), o
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 73, "[PlayerFollowableComponent] UpdatePlayerFollowers handler工厂旷工", ["HandlerType", e])
    }
    OnInitData()
    {
        super.OnInitData();
        this.qHa = new Map;
        this.tzf = new Map;
        this.CommandInvoker = new GameCommand_1.CommandInvoker;
        var e = this.Entity.CheckGetComponent(0);
        this.j8 = e?.GetPlayerId() ?? 0;
        for (const o of PlayerFollowableComponent_1.rzf.keys()) this.GetOrCreateHandler(o);
        e = e?.PlayerFollowersInfo?.OI_;
        return e && this.UpdatePlayerFollowers(e), !0
    }
    OnClear()
    {
        if (this.qHa?.clear(); this.qHa = void 0; this.tzf)
            for (const e of this.tzf.values()) e.OnClear();
        return this.CommandInvoker?.ClearAllCommand();
        this.CommandInvoker = void 0;
        this.tzf?.clear();
        this.tzf = void 0, super.OnClear()
    }
    UpdatePlayerFollowers(e)
    {
        if (this.qHa && this.tzf)
        {
            this.CommandInvoker?.ClearAllCommand();
            for (const h of e)
            {
                var o = MathUtils_1.MathUtils.LongToNumber(h.F4n);
                if (o <= 0)
                {
                    if (this.qHa.has(h.h5n))
                    {
                        var l = this.qHa.get(h.h5n);
                        r = (this.qHa.delete(h.h5n), GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(l));
                        for (const w of this.tzf.values()) r.AddReceiver(w.RemoveFollowerReceiver());
                        this.CommandInvoker?.SubmitCommand(r, !1)
                    }
                }
                else
                {
                    l = this.qHa.get(h.h5n);
                    if (l && l !== o)
                    {
                        var t = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(l);
                        for (const d of this.tzf.values()) t.AddReceiver(d.RemoveFollowerReceiver());
                        this.CommandInvoker?.SubmitCommand(t, !1)
                    }
                    this.qHa.set(h.h5n, o)
                }
            }
            for (var [a, n] of this.qHa)
            {
                var a = IFollow_1.playerFollowerPriority.get(a);
                i = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers(new IFollow_1.PlayerFollowerInfo(n, a));
                for (const _ of this.tzf.values()) i.AddReceiver(_.AddFollowerReceiver());
                this.CommandInvoker?.SubmitCommand(i, !1)
            }
            var s = GameCommand_1.GameCommandFactory.CreateGameCommandWithReceivers();
            for (const F of this.tzf.values()) s.AddReceiver(F.FlushFollowerReceiver());
            this.CommandInvoker?.SubmitCommand(s, !1);
            this.CommandInvoker?.ExecuteAllCommand()
        }
    }
    GetFollowerCreatureDataId(e)
    {
        return this.qHa?.get(e) ?? 0
    }
    GetFollower()
    {
        return FollowUtils_1.FollowUtils.GetPlayerFollowShooter(this.j8)
    }
    IsFollowerEnable()
    {
        return FollowUtils_1.FollowUtils.IsFollowShooterEnable(this.j8)
    }
    SetFollowerEnable(e)
    {
        FollowUtils_1.FollowUtils.SetPlayerFollowShooterEnable(this.j8, e)
    }
};
PlayerFollowableComponent.rzf = new Map([[IFollow_1.EPlayerFollowerHandlerType.FollowShooter, PlayerFollowerFollowShooterHandler_1.playerFollowerFollowShooterHandlerFactory], [IFollow_1.EPlayerFollowerHandlerType.Vehicle, PlayerFollowerVehicleHandler_1.playerFollowerVehicleHandlerFactory], [IFollow_1.EPlayerFollowerHandlerType.Chair, PlayerFollowerChairHandler_1.playerFollowerChairHandlerFactory], [IFollow_1.EPlayerFollowerHandlerType.Mecha, PlayerFollowerMechaHandler_1.playerFollowerMechaHandlerFactory]]);
PlayerFollowableComponent = PlayerFollowableComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(249)], PlayerFollowableComponent);
exports.PlayerFollowableComponent = PlayerFollowableComponent;
//# sourceMappingURL=PlayerFollowableComponent.js.map
