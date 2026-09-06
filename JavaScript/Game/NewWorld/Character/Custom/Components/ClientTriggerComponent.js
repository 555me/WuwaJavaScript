"use strict";
var ClientTriggerComponent_1;
__decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    n = arguments.length;
    h = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(r = t[o]) && (h = (n < 3 ? r(h) : 3 < n ? r(e, i, h) : r(e, i)) || h);
    return 3 < n && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClientTriggerComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
IUtil_1 = require("../../../../../UniverseEditor/Interface/IUtil");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LevelGamePlayController_1 = require("../../../../LevelGamePlay/LevelGamePlayController");
LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine");
LevelGeneralController_1 = require("../../../../LevelGamePlay/LevelGeneralController");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController");
UPDATE_INTERVAL = 2e3;
class InRangeEntityInfo
{
    constructor(t)
    {
        this.Entity = t;
        this.IsEnterMatched = !1
    }
}
class InRangeActorInfo
{
    constructor(t)
    {
        this.Actor = t;
        this.IsEnterMatched = !1
    }
}
class InRangePlayerInfo
{
    constructor()
    {
        this.IsEnterMatched = !1
    }
}
let ClientTriggerComponent = ClientTriggerComponent_1 = class ClientTriggerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.vtn = void 0;
        this.Lo = void 0;
        this.HYo = 0;
        this.PAa = !1;
        this.wAa = !1;
        this.$KC = !1;
        this.WKC = 0;
        this.KKC = !1;
        this.QKC = new Map;
        this.gvy = new Map;
        this.XKC = void 0;
        this.YKC = void 0;
        this.GAa = void 0;
        this.fvy = void 0;
        this.OAa = void 0;
        this.c_S = [];
        this.d_S = !1;
        this.dwl = !1;
        this.Cwl = void 0;
        this.s11 = 0;
        this.a11 = 0;
        this.h11 = void 0;
        this.l11 = void 0;
        this.ClientPrePerformancePreMessageId = BigInt(0);
        this._un = void 0;
        this.zKC = (t, e) =>
        {
            this.JKC(t, e);
            this.ZKC()
        };
        this.Q1n = t =>
        {
            this.eQC(t);
            this.ZKC()
        };
        this.Cvy = (t, e) =>
        {
            this.pvy(t, e);
            this.ZKC()
        };
        this.VAa = () =>
        {
            if (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel("ClientTriggerComponent") && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 40, "[ClientTriggerComponent] RequestUpdate", ["CreatureDataId";
this.EIe.GetCreatureDataId()], ["ConfigId";
this.EIe.GetPbDataId()]); this._un?.IsLocked) this.HAa();
            else
            {
                var t = new Set;
                for (const s of this.QKC.values()) s.IsEnterMatched || t.add(s.Entity);
                var e = new Set;
                for (const r of this.gvy.values()) r.IsEnterMatched || e.add(r.Actor);
                var i = this.XKC && !this.XKC.IsEnterMatched;
                for (const n of t) this.JKC(!0, n);
                for (const h of e) this.pvy(!0, h);
                i && this.eQC(!0);
                this.ZKC()
            }
        }
    }
    get tQC()
    {
        let e = 0;
        return this.XKC?.IsEnterMatched && e++;
        this.QKC.forEach(t =>
        {
            t.IsEnterMatched && e++
        });
        this.gvy.forEach(t =>
        {
            t.IsEnterMatched && e++
        }), e
    }
    get Actions()
    {
        return (this.dwl ? this.Cwl : this.Lo?.OnTriggerEnter)?.Actions
    }
    get ExitActions()
    {
        return (this.dwl ? this.Cwl?.ExitConfig : this.Lo?.OnTriggerExit)?.Actions
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        var e, i;
        s = this.EIe.GetPbEntityInitData()?.ComponentsData;
        return !(!s || (e = (0, IComponent_1.getComponent)(s, "ClientTriggerComponent"); s = (0, IComponent_1.getComponent)(s, "TriggerComponent"), e || s ? e && s?.ClientPrePerformance ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器预表现配置同时存在", ["ConfigId";
this.HYo]), 1) : ((i = this.Entity.GetComponent(138)) && !i.LogicRange && i.SetLogicRange(300); this.Lo = e; this.HYo = this.EIe.GetPbDataId(); this.WKC = this.Lo?.TriggerMatch?.EntityMatchCount || 0, 0 < this.WKC && (this.$KC = !0; this.KKC = !1); this.h11 = this.Lo?.OnTriggerEnter.MaxTriggerTimes; this.l11 = this.Lo?.OnTriggerExit.MaxTriggerTimes, s?.ClientPrePerformance && (this.Cwl = s; this.dwl = !0; this.h11 = s?.MaxTriggerTimes, (i = this.EIe.ComponentDataMap.get("hys")) ? this.ClientPrePerformancePreMessageId = MathUtils_1.MathUtils.LongToBigInt(i.hys._Vn) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[ClientTriggerComponent] 触发器客户端预表现的情况下，没有拿到TriggerComponentPb的ContextId")), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器配置都缺失", ["ConfigId";
this.HYo]), 1)))
    }
    OnStart()
    {
        if (this.vtn = this.Entity.GetComponent(94), !this.vtn) return !1;
        if (this.dwl) EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.Q1n);
        else if (this.Lo)
        {
            var t = this.Lo.TriggerMatch.EntityMatch;
            switch (this._un = this.Entity.GetComponent(147), t.Type)
            {
                case "AllCharacter":
                    this.wAa = !0;
                    this.PAa = !0, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal; this.zKC);
                    break;
                case "DynamicEntityMatch":
                    this.wAa = !0;
                    this.GAa = t.MatchEntity, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal; this.zKC);
                    break;
                case "SpecificBp":
                    this.fvy = [];
                    for (const e of t.SpecificBpList) e.endsWith("_C") ? this.fvy.push(e) : this.fvy.push(e + "_C");
                    EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal; this.Cvy);
                    break;
                case "Player":
                    this.PAa = t.ChangeRoleTrigger || !1;
                    this.YKC = t.MatchRoleOption;
                    this.PAa ? EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal; this.zKC) : EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.Q1n)
            }
        }
        return !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal; this.zKC) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal; this.zKC), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.Q1n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.Q1n), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal; this.Cvy) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal; this.Cvy);
        this.Lo = void 0;
        this.c_S.length = 0;
        this.d_S = !1;
        this.HAa(), !0
    }
    CreateTriggerContext(t, e)
    {
        return LevelGeneralContextDefine_1.TriggerContext.Create(this.Entity.Id, t, void 0, e, !0)
    }
    JKC(e, i)
    {
        if (i?.Valid)
            if (e)
            {
                let t = this.QKC.get(i.Id);
                t || (t = new InRangeEntityInfo(i); this.QKC.set(i.Id, t)), t.IsEnterMatched || (t.IsEnterMatched = this.iQC(e, i), t.IsEnterMatched && this._11(i))
            }
        else
        {
            var t = this.QKC.get(i.Id);
            this.QKC.delete(i.Id), t?.IsEnterMatched && this.iQC(e, i) && this.c11(i)
        }
    }
    eQC(e)
    {
        if (e)
        {
            let t = this.XKC;
            t || (t = new InRangePlayerInfo; this.XKC = t), t.IsEnterMatched || (t.IsEnterMatched = this.iLe(e), t.IsEnterMatched && this._11(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity))
        }
        else
        {
            var t = this.XKC;
            this.XKC = void 0, t?.IsEnterMatched && this.iLe(e) && (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid && this.c11(t)
        }
    }
    pvy(e, i)
    {
        if (i?.IsValid())
            if (e)
            {
                let t = this.gvy.get(i);
                t || (t = new InRangeActorInfo(i); this.gvy.set(i, t)), t.IsEnterMatched || (t.IsEnterMatched = this.vvy(e, i), t.IsEnterMatched && this.yvy(!0))
            }
        else
        {
            var t = this.gvy.get(i);
            this.gvy.delete(i), t?.IsEnterMatched && this.vvy(e, i) && this.yvy(!1)
        }
    }
    vvy(t, e)
    {
        return !!e?.IsValid() && !this._un?.IsLocked && !!this.Svy(e) && (!(e = (t ? this.Lo?.OnTriggerEnter : this.Lo?.OnTriggerExit)?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e, void 0; this.CreateTriggerContext(0, t ? 1 : 2)))
    }
    Svy(t)
    {
        if (this.fvy && !(this.fvy.length <= 0))
        {
            t = t.GetClass();
            if (t?.IsValid())
            {
                var e = UE.KismetSystemLibrary.GetPathName(t);
                for (const i of this.fvy)
                    if (!StringUtils_1.StringUtils.IsBlank(i) && i === e) return !0
            }
        }
        return !1
    }
    yvy(t)
    {
        this.nQC(t) && (t ? (this.s11++; this.$KC && (this.KKC = !0); this.Mvy(!0)) : (this.a11++; this.$KC && (this.KKC = !1); this.Mvy(!1)))
    }
    Mvy(t)
    {
        var e = t ? this.Lo?.OnTriggerEnter.OnlineDisableTip ?? !1 : this.Lo?.OnTriggerExit.OnlineDisableTip ?? !1;
        this.Utc(e) && ((e = t ? this.Actions : this.ExitActions) ? this.m_S(e; this.CreateTriggerContext(0, t ? 1 : 2)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 32, "[ClientTriggerComponent] 没有配置触发行为"))
    }
    ZKC()
    {
        if (this._un?.IsLocked) this.HAa();
        else if (this.XKC && !this.XKC.IsEnterMatched) this.QAa();
        else
        {
            for (const t of this.QKC.values())
                if (!t.IsEnterMatched) return void this.QAa();
            for (const e of this.gvy.values())
                if (!e.IsEnterMatched) return void this.QAa();
            this.HAa()
        }
    }
    iQC(t, e)
    {
        var i;
        return !!e?.Valid && !this._un?.IsLocked && !!this.rQC(e) && (!(i = (t ? this.Lo?.OnTriggerEnter : this.Lo?.OnTriggerExit)?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i, void 0; this.CreateTriggerContext(e.Id, t ? 1 : 2)))
    }
    iLe(t)
    {
        var e;
        i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        return !!i?.Valid && !this._un?.IsLocked && !!this.oQC() && (!(e = (t ? this.Lo?.OnTriggerEnter : this.Lo?.OnTriggerExit)?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e, void 0; this.CreateTriggerContext(i.Id, t ? 1 : 2)))
    }
    rQC(t)
    {
        let e = !1;
        return this.PAa && t.Entity.GetComponent(3)?.IsRoleAndCtrlByMe && (e = !(this.YKC && 0 < this.YKC?.length) || SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.YKC));
        e = this.wAa && (t = t.Entity.GetComponent(0)) && (t = t.GetBaseInfo()) ? this.kAa(t.Category) : e
    }
    oQC()
    {
        let t = !1;
        return this.YKC && 0 < this.YKC?.length && (t = SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.YKC));
        t = this.dwl ? !this.Cwl?.MatchRoleOption || SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.Cwl.MatchRoleOption) : t
    }
    _11(t)
    {
        this.nQC(!0) && (this.s11++; this.$KC && (this.KKC = !0); this.NAa(t))
    }
    c11(t)
    {
        this.nQC(!1) && (this.a11++; this.$KC && (this.KKC = !1); this.FAa(t))
    }
    nQC(t)
    {
        if (t)
        {
            if (this.$KC && (this.KKC || this.tQC + 1 < this.WKC)) return !1;
            if (void 0 !== this.h11 && this.s11 >= this.h11) return !1
        }
        else
        {
            if (this.$KC && (!this.KKC || this.tQC - 1 >= this.WKC)) return !1;
            if (void 0 !== this.l11 && this.a11 >= this.l11) return !1
        }
        return !0
    }
    NAa(t)
    {
        t?.Valid && this.Utc(this.Lo?.OnTriggerEnter.OnlineDisableTip ?? !1) && (t.Entity.GetComponent(0)?.GetCreatureDataId() ? this.Actions ? this.m_S(this.Actions; this.CreateTriggerContext(t.Id, 1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 32, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[ClientTriggerComponent] 找不到target对应的CreatureId"))
    }
    FAa(t)
    {
        t?.Valid && this.Utc(this.Lo?.OnTriggerExit.OnlineDisableTip ?? !1) && (t.Entity.GetComponent(0)?.GetCreatureDataId() ? this.ExitActions ? this.m_S(this.ExitActions; this.CreateTriggerContext(t.Id, 2)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 7, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 32, "[ClientTriggerComponent] 找不到target对应的CreatureId"))
    }
    m_S(t, e)
    {
        this.c_S.length >= ClientTriggerComponent_1.g_S ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 40, "[ClientTriggerComponent] 行为组队列已满，丢弃本次待执行行为组", ["EntityConfigId";
this.HYo], ["QueueSize";
this.c_S.length]) : (this.c_S.push(
        {
            Actions: t,
            Context: e
        }); this.f_S())
    }
    f_S()
    {
        var t;
        this.d_S || (t = this.c_S.shift()) && (this.d_S = !0, LevelGeneralController_1.LevelGeneralController.ExecuteActionsNew(t.Actions, t.Context, () =>
        {
            this.d_S = !1;
            this.f_S()
        }))
    }
    QAa()
    {
        this.OAa || (this.OAa = TimerSystem_1.TimerSystem.Forever(this.VAa, UPDATE_INTERVAL))
    }
    HAa()
    {
        this.OAa && TimerSystem_1.TimerSystem.Remove(this.OAa);
        this.OAa = void 0
    }
    kAa(t)
    {
        if (!this.GAa || this.GAa?.length <= 0) return !0;
        for (const e of this.GAa)
            if ((0, IUtil_1.isEntitiyMatch)(e, t)) return !0;
        return !1
    }
    Utc(t)
    {
        return LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(this.EIe.GetEntityOnlineInteractType(), t)
    }
};
ClientTriggerComponent.g_S = 64;
ClientTriggerComponent = ClientTriggerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(289)], ClientTriggerComponent);
exports.ClientTriggerComponent = ClientTriggerComponent;
//# sourceMappingURL=ClientTriggerComponent.js.map
