"use strict";
var __decorate = this && this.__decorate || function (e, t, r, o)
{
    var i;
    n = arguments.length;
    s = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(i = e[h]) && (s = (n < 3 ? i(s) : 3 < n ? i(t, r, s) : i(t, r)) || s);
    return 3 < n && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaPerformComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
let MechaPerformComponent = class MechaPerformComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.y9S = void 0;
        this.FFM = void 0;
        this.S9S = void 0
    }
    OnActivate()
    {
        var e = this.Entity.GetComponent(0);
        t = e.ComponentDataMap.get("vUS")?.vUS;
        t && void 0 !== (t = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItem(t.MUS,
        {
            ParamType: 0,
            OwnerPlayerId: e.GetPlayerId()
        })) && this.SetDriver(t.GetCreatureDataId())
    }
    SetDriver(e; t = !1)
    {
        if (e !== this.y9S)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 116, "MechaPerformComponent SetDriver", ["entity";
this.Entity], ["old driver";
this.y9S], ["new driver", e]);
            var r = this.Entity.GetComponent(0);
            for (const o of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItemsByPlayer(r.GetPlayerId(), !0))
                if (o.GetCreatureDataId() === e) return this.S9S = this.y9S;
            this.y9S = o.GetCreatureDataId();
            this.FFM = o.GetConfigId, void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMechaChangeDriver; r.GetCreatureDataId(); this.y9S; this.S9S);
            t && this.ClearDriver()
        }
    }
    ClearDriver(e = !1)
    {
        this.S9S = e ? void 0 : this.y9S;
        this.y9S = void 0;
        this.FFM = void 0;
        e = this.Entity.GetComponent(0);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMechaChangeDriver; e.GetCreatureDataId(); this.y9S; this.S9S)
    }
    GetDriver()
    {
        return this.y9S
    }
    GetDriverRoleId()
    {
        return this.FFM
    }
    GetLastDriver()
    {
        return this.S9S
    }
};
MechaPerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(402)], MechaPerformComponent);
exports.MechaPerformComponent = MechaPerformComponent;
//# sourceMappingURL=MechaPerformComponent.js.map
