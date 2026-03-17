"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayCommandMgr = void 0;
const Json_1 = require("../../../../../../../Core/Common/Json"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    DropCatchDefine_1 = require("../../DropCatchDefine"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCommandMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.oWg = new Map, this.nWg = new Map, this.sWg = [], this.aWg = new Map, this.gz = [], this.GetLogicContext = () => this.Context
    }
    Init() {
        this.oWg.clear(), this.nWg.clear(), this.sWg.length = 0, this.aWg.clear(), this.gz.length = 0, this.hWg()
    }
    hWg() {
        var t = this.Context.GetProxy().GetGameplayConfig();
        if (t) {
            this.lWg(t.GameplayTimeCommands, t => {
                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond,
                    s = this.oWg.get(i) ?? [];
                s.push(...t.Commands), this.oWg.set(i, s)
            }), this.lWg(t.RemainingTimeCommands, t => {
                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond,
                    s = this.nWg.get(i) ?? [];
                s.push(...t.Commands), this.nWg.set(i, s)
            }), this._Wg(t.SkillCommands, t => {
                this.sWg.push(t)
            });
            t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetAllDropItemConfig();
            if (t)
                for (const s of t) this._Wg(s.EffectCommands, t => {
                    var i = this.aWg.get(s.Id) ?? [];
                    i.push(t), this.aWg.set(s.Id, i)
                })
        }
    }
    OnTick(t) {
        this.uWg()
    }
    _Wg(t, i) {
        if (!StringUtils_1.StringUtils.IsEmpty(t)) {
            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    lWg(t, i) {
        if (!StringUtils_1.StringUtils.IsEmpty(t)) {
            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    ExecuteCommand(t, i) {
        var s = DropCatchDefine_1.commandClass[t];
        s ? (s.Execute(this, s = i), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "ExecuteCommand success", ["CommandName", t], ["Params", s])) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "ExecuteCommand failed", ["CommandName", t])
    }
    ExecuteDropItemEffectCommand(t) {
        t = this.aWg.get(t);
        if (t)
            for (const i of t) this.ExecuteCommand(i.CommandName, i.Params)
    }
    ExecuteSkillCommand() {
        for (const t of this.sWg) this.ExecuteCommand(t.CommandName, t.Params)
    }
    uWg() {
        var t, i, s = this.Context.GetGameplayTimeMgr().GetTime();
        this.gz.length = 0;
        for ([t, i] of this.oWg) s >= t && (i.forEach(t => {
            this.ExecuteCommand(t.CommandName, t.Params)
        }), this.gz.push(t));
        for (const a of this.gz) this.oWg.delete(a);
        var o, e, r = this.Context.GetGameplayTimeMgr().GetRemainingTime();
        this.gz.length = 0;
        for ([o, e] of this.nWg) r <= o && (e.forEach(t => {
            this.ExecuteCommand(t.CommandName, t.Params)
        }), this.gz.push(o));
        for (const h of this.gz) this.nWg.delete(h)
    }
}
exports.DropCatchGameplayCommandMgr = DropCatchGameplayCommandMgr;
//# sourceMappingURL=DropCatchGameplayCommandMgr.js.map