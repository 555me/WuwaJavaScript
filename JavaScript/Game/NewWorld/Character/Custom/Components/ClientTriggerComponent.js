"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r) {
    var s, n = arguments.length,
        h = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (h = (n < 3 ? s(h) : 3 < n ? s(e, i, h) : s(e, i)) ||
            h);
    return 3 < n && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ClientTriggerComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    IUtil_1 = require("../../../../../UniverseEditor/Interface/IUtil"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGamePlayController_1 = require("../../../../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralController_1 = require("../../../../LevelGamePlay/LevelGeneralController"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController"),
    UPDATE_INTERVAL = 2e3;
class InRangeEntityInfo {
    constructor(t) {
        this.IsEnterMatched = !1, this.Entity = t
    }
}
class InRangePlayerInfo {
    constructor() {
        this.IsEnterMatched = !1
    }
}
let ClientTriggerComponent = class ClientTriggerComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.vtn = void 0, this.Lo = void 0, this.HYo = 0, this.PAa = !
            1, this.wAa = !1, this.$KC = !1, this.WKC = 0, this.KKC = !1, this.QKC = new Map, this.XKC = void 0,
            this.YKC = void 0, this.GAa = void 0, this.OAa = void 0, this.dwl = !1, this.Cwl = void 0, this
            .s11 = 0, this.a11 = 0, this.h11 = void 0, this.l11 = void 0, this
            .ClientPrePerformancePreMessageId = BigInt(0), this._un = void 0, this.zKC = (t, e) => {
                this.JKC(t, e), this.ZKC()
            }, this.Q1n = t => {
                this.eQC(t), this.ZKC()
            }, this.VAa = () => {
                if (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel("ClientTriggerComponent") &&
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 39,
                        "[ClientTriggerComponent] RequestUpdate", ["CreatureDataId", this.EIe
                        .GetCreatureDataId()], ["ConfigId", this.EIe.GetPbDataId()]), this._un?.IsLocked) this
                    .HAa();
                else {
                    var t = new Set;
                    for (const i of this.QKC.values()) i.IsEnterMatched || t.add(i.Entity);
                    var e = this.XKC && !this.XKC.IsEnterMatched;
                    for (const r of t) this.JKC(!0, r);
                    e && this.eQC(!0), this.ZKC()
                }
            }
    }
    get tQC() {
        let e = 0;
        return this.XKC?.IsEnterMatched && e++, this.QKC.forEach(t => {
            t.IsEnterMatched && e++
        }), e
    }
    get Actions() {
        return (this.dwl ? this.Cwl : this.Lo?.OnTriggerEnter)
            ?.Actions
    }
    get ExitActions() {
        return (this.dwl ? this.Cwl?.ExitConfig : this.Lo?.OnTriggerExit)
            ?.Actions
    }
    OnInitData(t) {
        this.EIe = this.Entity.GetComponent(0);
        var e, i, r = this.EIe.GetPbEntityInitData()
            ?.ComponentsData;
        return !(!r || (e = (0, IComponent_1.getComponent)(r, "ClientTriggerComponent"), r = (0, IComponent_1
                .getComponent)(r, "TriggerComponent"), e || r ? e && r?.ClientPrePerformance ? (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                    "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器预表现配置同时存在", ["ConfigId", this.HYo]), 1) :
            ((i = this.Entity.GetComponent(135)) && !i.LogicRange && i.SetLogicRange(300), this.Lo = e,
                this.HYo = this.EIe.GetPbDataId(), this.WKC = this.Lo?.TriggerMatch?.EntityMatchCount ||
                0, 0 < this.WKC && (this.$KC = !0, this.KKC = !1), this.h11 = this.Lo?.OnTriggerEnter
                .MaxTriggerTimes, this.l11 = this.Lo?.OnTriggerExit.MaxTriggerTimes, r
                ?.ClientPrePerformance && (this.Cwl = r, this.dwl = !0, this.h11 = r?.MaxTriggerTimes, (
                        i = this.EIe.ComponentDataMap.get("hys")) ? this
                    .ClientPrePerformancePreMessageId = MathUtils_1.MathUtils.LongToBigInt(i.hys._Vn) :
                    Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72,
                        "[ClientTriggerComponent] 触发器客户端预表现的情况下，没有拿到TriggerComponentPb的ContextId")), 0
                ) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39,
                "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器配置都缺失", ["ConfigId", this.HYo]), 1)))
    }
    OnStart() {
        if (this.vtn = this.Entity.GetComponent(93), !this.vtn) return !1;
        if (this.dwl) EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
            .OnMyPlayerInOutRangeLocal, this.Q1n);
        else if (this.Lo) {
            var t = this.Lo.TriggerMatch.EntityMatch;
            switch (this._un = this.Entity.GetComponent(144), t.Type) {
                case "AllCharacter":
                    this.wAa = !0, this.PAa = !0, EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                        EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zKC);
                    break;
                case "DynamicEntityMatch":
                    this.wAa = !0, this.GAa = t.MatchEntity, EventSystem_1.EventSystem.AddWithTarget(this
                        .Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zKC);
                    break;
                case "Player":
                    this.PAa = t.ChangeRoleTrigger || !1, this.YKC = t.MatchRoleOption, this.PAa ? EventSystem_1
                        .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                            .OnEntityInOutRangeLocal, this.zKC) : EventSystem_1.EventSystem.AddWithTarget(this
                            .Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Q1n)
            }
        }
        return !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                .OnEntityInOutRangeLocal, this.zKC) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zKC), EventSystem_1.EventSystem
            .HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Q1n) &&
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnMyPlayerInOutRangeLocal, this.Q1n), this.Lo = void 0, this.HAa(), !0
    }
    CreateTriggerContext(t, e) {
        return LevelGeneralContextDefine_1.TriggerContext.Create(this.Entity.Id, t, void 0, e, !0)
    }
    JKC(e, i) {
        if (i?.Valid)
            if (e) {
                let t = this.QKC.get(i.Id);
                t || (t = new InRangeEntityInfo(i), this.QKC.set(i.Id, t)), t.IsEnterMatched || (t
                    .IsEnterMatched = this.iQC(e, i), t.IsEnterMatched && this._11(i))
            } else {
                var t = this.QKC.get(i.Id);
                this.QKC.delete(i.Id), t?.IsEnterMatched && this.iQC(e, i) && this.c11(i)
            }
    }
    eQC(e) {
        if (e) {
            let t = this.XKC;
            t || (t = new InRangePlayerInfo, this.XKC = t), t.IsEnterMatched || (t.IsEnterMatched = this.iLe(e),
                t.IsEnterMatched && this._11(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity))
        } else {
            var t = this.XKC;
            this.XKC = void 0, t?.IsEnterMatched && this.iLe(e) && (t = ModelManager_1.ModelManager
                    .SceneTeamModel?.GetCurrentEntity)
                ?.Valid && this.c11(t)
        }
    }
    ZKC() {
        if (this._un?.IsLocked) this.HAa();
        else if (this.XKC && !this.XKC.IsEnterMatched) this.QAa();
        else {
            for (const t of this.QKC.values())
                if (!t.IsEnterMatched) return void this.QAa();
            this.HAa()
        }
    }
    iQC(t, e) {
        var i;
        return !!e?.Valid && !this._un?.IsLocked && !!this.rQC(e) && (!(i = (t ? this.Lo?.OnTriggerEnter : this
                    .Lo?.OnTriggerExit)
                ?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController
            .CheckConditionNew(i, void 0, this.CreateTriggerContext(e.Id, t ? 1 : 2)))
    }
    iLe(t) {
        var e, i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        return !!i?.Valid && !this._un?.IsLocked && !!this.oQC() && (!(e = (t ? this.Lo?.OnTriggerEnter : this
                    .Lo?.OnTriggerExit)
                ?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController
            .CheckConditionNew(e, void 0, this.CreateTriggerContext(i.Id, t ? 1 : 2)))
    }
    rQC(t) {
        let e = !1;
        return this.PAa && t.Entity.GetComponent(3)
            ?.IsRoleAndCtrlByMe && (e = !(this.YKC && 0 < this.YKC?.length) || SceneTeamController_1
                .SceneTeamController.IsMatchRoleOption(this.YKC)), e = this.wAa && (t = t.Entity.GetComponent(
                0)) && (t = t.GetBaseInfo()) ? this.kAa(t.Category) : e
    }
    oQC() {
        let t = !1;
        return this.YKC && 0 < this.YKC?.length && (t = SceneTeamController_1.SceneTeamController
                .IsMatchRoleOption(this.YKC)), t = this.dwl ? !this.Cwl?.MatchRoleOption ||
            SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.Cwl.MatchRoleOption) : t
    }
    _11(t) {
        this.nQC(!0) && (this.s11++, this.$KC && (this.KKC = !0), this.NAa(t))
    }
    c11(t) {
        this.nQC(!1) && (this.a11++, this.$KC && (this.KKC = !1), this.FAa(t))
    }
    nQC(t) {
        if (t) {
            if (this.$KC && (this.KKC || this.tQC + 1 < this.WKC)) return !1;
            if (null != this.h11 && this.s11 >= this.h11) return !1
        } else {
            if (this.$KC && (!this.KKC || this.tQC - 1 >= this.WKC)) return !1;
            if (null != this.l11 && this.a11 >= this.l11) return !1
        }
        return !0
    }
    NAa(t) {
        t?.Valid && this.Utc(this.Lo?.OnTriggerEnter.OnlineDisableTip ?? !1) && (t.Entity.GetComponent(0)
            ?.GetCreatureDataId() ? this.Actions ? LevelGeneralController_1.LevelGeneralController
            .ExecuteActionsNew(this.Actions, this.CreateTriggerContext(t.Id, 1)) : Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("SceneItem", 31, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log.CheckError() &&
            Log_1.Log.Error("SceneItem", 31, "[ClientTriggerComponent] 找不到target对应的CreatureId"))
    }
    FAa(t) {
        t?.Valid && this.Utc(this.Lo?.OnTriggerExit.OnlineDisableTip ?? !1) && (t.Entity.GetComponent(0)
            ?.GetCreatureDataId() ? this.ExitActions ? LevelGeneralController_1.LevelGeneralController
            .ExecuteActionsNew(this.ExitActions, this.CreateTriggerContext(t.Id, 2)) : Log_1.Log
        .CheckWarn() && Log_1.Log.Warn("SceneItem", 7, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log
            .CheckError() && Log_1.Log.Error("SceneItem", 31,
                "[ClientTriggerComponent] 找不到target对应的CreatureId"))
    }
    QAa() {
        this.OAa || (this.OAa = TimerSystem_1.TimerSystem.Forever(this.VAa, UPDATE_INTERVAL))
    }
    HAa() {
        this.OAa && TimerSystem_1.TimerSystem.Remove(this.OAa), this.OAa = void 0
    }
    kAa(t) {
        if (!this.GAa || this.GAa?.length <= 0) return !0;
        for (const e of this.GAa)
            if ((0, IUtil_1.isEntitiyMatch)(e, t)) return !0;
        return !1
    }
    Utc(t) {
        return LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(this.EIe
            .GetEntityOnlineInteractType(), t)
    }
};
ClientTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(284)], ClientTriggerComponent), exports
    .ClientTriggerComponent = ClientTriggerComponent;
//# sourceMappingURL=ClientTriggerComponent.js.map
