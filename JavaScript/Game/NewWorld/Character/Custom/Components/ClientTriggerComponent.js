"use strict";
var __decorate = this && this.__decorate || function(t, e, i, r) {
    var s, n = arguments.length,
        h = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (h = (n < 3 ? s(h) : 3 < n ? s(e, i, h) : s(e, i)) || h);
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
let ClientTriggerComponent = class ClientTriggerComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.vtn = void 0, this.Lo = void 0, this.HYo = 0, this.PAa = !1, this.wAa = !1, this.BAa = 0, this.bAa = 0, this.qAa = void 0, this.GAa = void 0, this.OAa = void 0, this.dwl = !1, this.Cwl = void 0, this.s11 = 0, this.a11 = 0, this.h11 = void 0, this.l11 = void 0, this.ClientPrePerformancePreMessageId = BigInt(0), this.wS = void 0, this._un = void 0, this.zcn = (e, i) => {
            if (i?.Valid) {
                let t = !1;
                var r;
                this.PAa && i.Entity.GetComponent(3)?.IsRoleAndCtrlByMe && (t = !(this.qAa && 0 < this.qAa?.length) || SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.qAa)), (t = this.wAa && (r = i.Entity.GetComponent(0)) && (r = r.GetBaseInfo()) ? this.kAa(r.Category) : t) && (e ? (this.BAa && (this.bAa = t ? this.bAa++ : this.bAa, t = this.bAa === this.BAa), t && this._11(i)) : (this.BAa && (this.bAa = t ? this.bAa-- : this.bAa, t = this.bAa === this.BAa - 1), t && this.c11(i)))
            }
        }, this.Znn = t => {
            let e = !1;
            var i;
            this.qAa && 0 < this.qAa?.length && (e = SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.qAa)), (e = this.dwl ? !this.Cwl?.MatchRoleOption || SceneTeamController_1.SceneTeamController.IsMatchRoleOption(this.Cwl.MatchRoleOption) : e) && (i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity) && (t ? this._11(i) : this.c11(i))
        }, this.VAa = () => {
            if (this.wS && 0 !== this.wS.size)
                if (this._un?.IsLocked) this.HAa();
                else
                    for (var [, t] of this.wS) this.NAa(t);
            else this.HAa()
        }
    }
    get Actions() {
        return (this.dwl ? this.Cwl : this.Lo?.OnTriggerEnter)?.Actions
    }
    get ExitActions() {
        return (this.dwl ? this.Cwl?.ExitConfig : this.Lo?.OnTriggerExit)?.Actions
    }
    OnInitData(t) {
        this.EIe = this.Entity.GetComponent(0);
        var e, i, r = this.EIe.GetPbEntityInitData()?.ComponentsData;
        return !(!r || (e = (0, IComponent_1.getComponent)(r, "ClientTriggerComponent"), r = (0, IComponent_1.getComponent)(r, "TriggerComponent"), e || r ? e && r?.ClientPrePerformance ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器预表现配置同时存在", ["ConfigId", this.HYo]), 1) : ((i = this.Entity.GetComponent(132)) && !i.LogicRange && i.SetLogicRange(300), this.Lo = e, this.HYo = this.EIe.GetPbDataId(), this.wS = new Map, this.BAa = this.Lo?.TriggerMatch?.EntityMatchCount || 0, this.h11 = this.Lo?.OnTriggerEnter.MaxTriggerTimes, this.l11 = this.Lo?.OnTriggerExit.MaxTriggerTimes, r?.ClientPrePerformance && (this.Cwl = r, this.dwl = !0, this.h11 = r?.MaxTriggerTimes, (i = this.EIe.ComponentDataMap.get("hys")) ? this.ClientPrePerformancePreMessageId = MathUtils_1.MathUtils.LongToBigInt(i.hys._Vn) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72, "[ClientTriggerComponent] 触发器客户端预表现的情况下，没有拿到TriggerComponentPb的ContextId")), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[ClientTriggerComponent] 配置出错！客户端触发器配置和触发器配置都缺失", ["ConfigId", this.HYo]), 1)))
    }
    OnStart() {
        if (this.vtn = this.Entity.GetComponent(91), !this.vtn) return !1;
        if (this.dwl) EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Znn);
        else if (this.Lo) {
            var t = this.Lo.TriggerMatch.EntityMatch;
            switch (this._un = this.Entity.GetComponent(141), t.Type) {
                case "AllCharacter":
                    this.wAa = !0, this.PAa = !0, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zcn);
                    break;
                case "DynamicEntityMatch":
                    this.wAa = !0, this.GAa = t.MatchEntity, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zcn);
                    break;
                case "Player":
                    this.PAa = t.ChangeRoleTrigger || !1, this.qAa = t.MatchRoleOption, this.PAa ? EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zcn) : EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Znn)
            }
        }
        return !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zcn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.zcn), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Znn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Znn), this.Lo = void 0, this.HAa(), !0
    }
    CreateTriggerContext(t, e) {
        return LevelGeneralContextDefine_1.TriggerContext.Create(this.Entity.Id, t, void 0, e, !0)
    }
    _11(t) {
        void 0 === this.h11 ? this.NAa(t) : this.s11 >= this.h11 || (this.s11++, this.NAa(t))
    }
    c11(t) {
        void 0 === this.l11 ? this.FAa(t) : this.a11 >= this.l11 || (this.a11++, this.FAa(t))
    }
    jAa(t) {
        return !!t?.Valid && !this._un?.IsLocked && (!this.Lo?.OnTriggerEnter?.Condition || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(this.Lo.OnTriggerEnter.Condition, void 0, this.CreateTriggerContext(t.Id, 1)))
    }
    WAa(t) {
        var e;
        return !!t?.Valid && !this._un?.IsLocked && (!(e = this.Lo?.OnTriggerExit?.Condition) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e, void 0, this.CreateTriggerContext(t.Id, 2)))
    }
    NAa(t) {
        t?.Valid && this.Utc(this.Lo?.OnTriggerEnter.OnlineDisableTip ?? !1) && (this.jAa(t) ? t.Entity.GetComponent(0)?.GetCreatureDataId() ? this.Actions ? (LevelGeneralController_1.LevelGeneralController.ExecuteActionsNew(this.Actions, this.CreateTriggerContext(t.Id, 1)), this.wS.delete(t.Id)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 31, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[ClientTriggerComponent] 找不到target对应的CreatureId") : (this.wS.set(t.Id, t), this.QAa()))
    }
    FAa(t) {
        t?.Valid && (this.wS.delete(t.Id), this.Utc(this.Lo?.OnTriggerExit.OnlineDisableTip ?? !1)) && this.WAa(t) && (t.Entity.GetComponent(0)?.GetCreatureDataId() ? this.ExitActions ? LevelGeneralController_1.LevelGeneralController.ExecuteActionsNew(this.ExitActions, this.CreateTriggerContext(t.Id, 2)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 7, "[ClientTriggerComponent] 没有配置触发行为") : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31, "[ClientTriggerComponent] 找不到target对应的CreatureId"))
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
        return LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(this.EIe.GetEntityOnlineInteractType(), t)
    }
};
ClientTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(277)], ClientTriggerComponent), exports.ClientTriggerComponent = ClientTriggerComponent;
//# sourceMappingURL=ClientTriggerComponent.js.map