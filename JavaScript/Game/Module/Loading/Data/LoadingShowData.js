"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoadingShowData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class LoadingShowData {
    constructor() {
        this.uvi = [], this.cvi = 0, this.mvi = 0, this.dvi = [], this.hLt = 0, this.PGc = 0, this._Ui = 0, this
            .L9e = 0, this.Zed = 0
    }
    Initialize() {
        this.Cvi(), this.dvi = [...this.uvi], this.mvi = this.dvi.reduce((e, t) => e + t.Weight, 0)
    }
    gvi(e) {
        e = Array.from(new Map(e.map(e => [e.ImageId, e]))
            .values()), e = e[Math.floor(Math.random() * e.length)];
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 71, "获取loading界面数据", ["id", e.LevelAreaId]), e
            .ImageId
    }
    Cvi() {
        this.DGc();
        var e = [],
            t = ModelManager_1.ModelManager.LoadingModel.GetSpecifiedLoadingConfig(),
            r = this.xGc(),
            i = (t ? (e.push(t.Id), ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig(), this
                .Zed = t.DuringTime) : r && 0 !== r.length ? e.push(...r) : e.push(...this.UGc()), []);
        for (const a of e) i.push(...ConfigManager_1.ConfigManager.LoadingConfig.GetLoadingTipsTextList(a));
        this.cvi = this.gvi(i), this.uvi = [];
        for (const o of i) o.ImageId === this.cvi && this.uvi.push(o)
    }
    xGc() {
        var e = ModelManager_1.ModelManager.LoadingModel.GetLoadingConfigId();
        if (e && 0 !== e.length) {
            var t, r, i = [];
            for (const a of ConfigManager_1.ConfigManager.LoadingConfig.GetLevelArea()) 1 === a.Type && (t = this
                .PGc >= a.LevelRange[0] && this.PGc <= a.LevelRange[1], r = e.includes(a.Id), t && r) && i.push(
                a.Id);
            return i
        }
    }
    DGc() {
        var e;
        this.PGc = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerLevel(), this._Ui = ModelManager_1
            .ModelManager.GameModeModel.MapId, this.L9e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(),
            0 !== ModelManager_1.ModelManager.LoadingModel.TargetTeleportId && void 0 !== ModelManager_1
            .ModelManager.LoadingModel.TargetTeleportId && (e = ConfigManager_1.ConfigManager.MapConfig
                .GetTeleportConfigById(ModelManager_1.ModelManager.LoadingModel.TargetTeleportId), ModelManager_1
                .ModelManager.LoadingModel.TargetTeleportId = 0, e) && void 0 !== (e = ModelManager_1.ModelManager
                .CreatureModel?.GetEntityData(e.TeleportEntityConfigId, e.MapId)) && (this.L9e = e.AreaId)
    }
    UGc() {
        var e, t, r, i, a = ConfigManager_1.ConfigManager.LoadingConfig.GetLevelArea(),
            o = [],
            n = [];
        for (const g of a) 1 !== g.Id && 0 === g.Type && (e = this.PGc >= g.LevelRange[0] && this.PGc <= g
            .LevelRange[1], t = g.MapId.includes(this._Ui), r = g.AreaId.includes(this.L9e), i = 0 === g
            .ConditionGroup || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(g
                .ConditionGroup.toString(), void 0), e && t && i && o.push(g), e && r && i) && n.push(g);
        var s = 0 < o.length ? o : n,
            h = s.filter(e => e.IsLimitShow),
            s = s.filter(e => !e.IsLimitShow);
        if (0 < h.length && 0 < h.filter(e => {
                e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e.ActivityId);
                return void 0 !== e && e.CheckIfInOpenTime()
            })
            .length) return h.map(e => e.Id);
        return 0 === s.length ? [a[0].Id] : s.map(e => e.Id)
    }
    pvi() {
        let t = this.mvi * Math.random();
        for (let e = 0; e < this.dvi.length; ++e) {
            var r = this.dvi[e];
            if (!(t > r.Weight)) return e;
            t -= r.Weight
        }
        return 0
    }
    GetNextTip() {
        if (0 !== this.uvi.length) {
            if (1 === this.uvi.length) return this.uvi[0];
            let e = -1;
            for (;
                (e = this.pvi()) === this.hLt;);
            return this.hLt = e, this.uvi[this.hLt]
        }
    }
    GetImageId() {
        return this.cvi
    }
    GetTipCount() {
        return this.uvi.length
    }
    GetDuringTime() {
        return this.Zed
    }
}
exports.LoadingShowData = LoadingShowData;
//# sourceMappingURL=LoadingShowData.js.map
