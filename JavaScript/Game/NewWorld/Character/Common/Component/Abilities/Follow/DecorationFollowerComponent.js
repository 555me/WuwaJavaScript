"use strict";
var DecorationFollowerComponent_1;
__decorate = this && this.__decorate || function (e, t, o, r)
{
    var i;
    n = arguments.length;
    _ = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) _ = Reflect.decorate(e, t, o, r);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (_ = (n < 3 ? i(_) : 3 < n ? i(t, o, _) : i(t, o)) || _);
    return 3 < n && _ && Object.defineProperty(t, o, _), _
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DecorationFollowerComponent = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ChairFollowerConfig_1 = require("./ChairFollowerConfig");
FollowUtils_1 = require("./FollowUtils");
IFollow_1 = require("./IFollow");
CHAIR_BINDING_FAST_RETRY_INTERVAL_MS = 500;
CHAIR_BINDING_FAST_RETRY_MAX_COUNT = 20;
CHAIR_BINDING_SLOW_RETRY_INTERVAL_MS = 5e3;
DECORATION_CONFIG_FACTORY = {
    Chair: () => new ChairFollowerConfig_1.ChairFollowerConfig
};
let DecorationFollowerComponent = DecorationFollowerComponent_1 = class DecorationFollowerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.HvS = void 0;
        this.CJt = void 0;
        this.VyM = void 0;
        this.HyM = 0
    }
    get Type()
    {
        return this.HvS
    }
    get IsChair()
    {
        return "Chair" === this.HvS
    }
    get ChairConfig()
    {
        return this.CJt instanceof ChairFollowerConfig_1.ChairFollowerConfig ? this.CJt : void 0
    }
    get NeedExternalPerformanceControl()
    {
        return this.CJt?.NeedExternalPerformanceControl ?? !1
    }
    OnInitData(e)
    {
        e = (e.GetParam(DecorationFollowerComponent_1)?.[0])?.DecorationConfig;
        return this.HvS = e?.Type, e && (this.CJt = this.jvS(e)), !0
    }
    jvS(e)
    {
        var t = DECORATION_CONFIG_FACTORY[e.Type];
        if (t) return (t = t()).ApplyRawConfig(e), t
    }
    OnInit()
    {
        return this.CJt?.Load(() =>
        {});
        this.NeedExternalPerformanceControl && this.Entity?.GetComponent(150)?.SetPerformanceStateControlledExternally(!0), !0
    }
    OnStart()
    {
        if (this.IsChair)
        {
            const e = this.Entity;
            this.VyM = TimerSystem_1.TimerSystem.Next(() =>
            {
                this.VyM = void 0, e.Valid && this.Entity === e && this.IsChair && this.jyM()
            })
        }
        return !0
    }
    OnClear()
    {
        return this.$yM(), super.OnClear()
    }
    jyM()
    {
        var e = this.Entity?.GetComponent(0);
        let t = e?.GetSummonerPlayerId() ?? 0;
        var o = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        if (o <= 0) this.WyM();
        else
        {
            e = e?.SummonerPlayerEntityId ?? 0;
            if ((t = t <= 0 && 0 < e && (r = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(e)?.Entity)?.GetComponent(0)?.GetPlayerId()) && 0 < r ? r : t) <= 0) return e <= 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 放弃: 椅子无召唤者归属信息(服务端未下发)"), void this.$yM()) : void this.WyM();
            var r = this.Entity;
            r ? (e = FollowUtils_1.FollowUtils.GetPlayerFollowHandler(t, IFollow_1.EPlayerFollowerHandlerType.Chair)) ? (this.$yM(); t === o ? e.TryRebindLocalChairEntity(r) : e.TryStartRemoteVisibilityByChairEntity(r)) : this.WyM() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 跳过: 椅子实体为空")
        }
    }
    WyM()
    {
        this.VyM || (this.VyM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.VyM = void 0;
            this.HyM++;
            this.jyM()
        }; this.HyM < CHAIR_BINDING_FAST_RETRY_MAX_COUNT ? CHAIR_BINDING_FAST_RETRY_INTERVAL_MS : CHAIR_BINDING_SLOW_RETRY_INTERVAL_MS))
    }
    $yM()
    {
        this.VyM && (TimerSystem_1.TimerSystem.Remove(this.VyM); this.VyM = void 0);
        this.HyM = 0
    }
};
DecorationFollowerComponent = DecorationFollowerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(391)], DecorationFollowerComponent);
exports.DecorationFollowerComponent = DecorationFollowerComponent;
//# sourceMappingURL=DecorationFollowerComponent.js.map
