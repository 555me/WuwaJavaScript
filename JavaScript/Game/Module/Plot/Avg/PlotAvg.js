"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAvg = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    PlotAvgCharacter_1 = require("./PlotAvgCharacter"),
    PlotAvgUtils_1 = require("./PlotAvgUtils");
class PlotAvg {
    constructor() {
        this.ewC = new Map, this.twC = void 0
    }
    async AvgCharacterEnterAsync(t) {
        var r;
        return this.ewC.has(t.CharacterId) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 43,
            "[PlotAvg] 角色进场失败，角色已存在"), !1) : ((r = new PlotAvgCharacter_1.PlotAvgCharacter)
            .TalkerId = t.CharacterId, r.Position = t.Position, r.AnimationType = t.AnimationType, r.Direction =
            PlotAvgUtils_1.PlotAvgUtils.GetSpineDirectionByPosition(t.Position), this.ewC.set(t.CharacterId, r),
            await this.iwC(t), !0)
    }
    async iwC(t) {
        this.twC ? await this.twC.PlayCharacterEnterPerformAsync(t) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "Plot", 43, "[PlotAvg] PerformHandler 未设置，跳过角色进场表现")
    }
    SetPerformHandler(t) {
        this.twC = t
    }
    ClearPerformHandler() {
        this.twC = void 0
    }
    async AvgCharacterExitAsync(t) {
        return this.ewC.has(t) ? (await this.rwC(t), this.ewC.delete(t), !0) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("Plot", 43, "[PlotAvg] 角色退场失败，角色不存在"), !1)
    }
    async rwC(t) {
        this.twC ? await this.twC.PlayCharacterExitPerformAsync(t) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "Plot", 43, "[PlotAvg] PerformHandler 未设置，跳过角色退场表现")
    }
    async AvgCharacterMoveAsync(t) {
        var r, o = this.ewC.get(t.CharacterId);
        o ? (r = t.TargetPosition) === o.Position ? Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 43,
                "[PlotAvg] 角色移动失败，目标位置与当前位置相同") : (o.Position = r, await this.owC(t)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Plot", 43, "[PlotAvg] 角色移动失败，角色不存在")
    }
    async owC(t) {
        this.twC ? await this.twC.PlayCharacterMovePerformAsync(t) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "Plot", 43, "[PlotAvg] PerformHandler 未设置，跳过角色移动表现")
    }
    ChangeCharacterAnim(t, r, o) {
        var a = this.ewC.get(t);
        a ? a.AnimationType !== r && (a.AnimationType = r, this.twC ? this.twC.ChangeCharacterAnim(t, r, o) : Log_1
                .Log.CheckError() && Log_1.Log.Error("Plot", 43, "[PlotAvg] PerformHandler 未设置，跳过角色动画表现")) : Log_1
            .Log.CheckError() && Log_1.Log.Error("Plot", 43, "[PlotAvg] 角色动画失败，角色不存在")
    }
    async AvgCharacterEnterOrChangeAnim(t) {
        this.ewC.has(t.CharacterId) ? this.ChangeCharacterAnim(t.CharacterId, t.AnimationType, t.IsLoop) :
            await this.AvgCharacterEnterAsync(t)
    }
    OnPlotEnd() {
        this.ClearPerformHandler(), this.ewC.clear()
    }
    GetCharacter(t) {
        return this.ewC.get(t)
    }
    GetCharacterByPosition(t) {
        for (const r of this.ewC.values())
            if (r.Position === t) return r
    }
    CollectCharacters(t, r, o) {
        var a = new Set,
            t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(t, r, o);
        if (t) {
            r = t.find(t => "ShowTalk" === t.Name);
            if (r) {
                o = r.Params.TalkItems;
                if (o)
                    for (const e of o) this.CollectCharactersFromAvgTalk(e, a), this.CollectCharactersFromActions(e,
                        a)
            }
        }
        return a
    }
    CollectCharactersFromAvgTalk(t, r) {
        "AvgTalk" === t.Type && t.WhoId && r.add(t.WhoId)
    }
    CollectCharactersFromActions(t, r) {
        if (t.IntroActions)
            for (const o of t.IntroActions) this.CollectCharactersFromAction(o, r);
        if (t.Actions)
            for (const a of t.Actions) this.CollectCharactersFromAction(a, r)
    }
    CollectCharactersFromAction(t, r) {
        "AvgPlayRoleAction" === t.Name && (t = t.Params, this.CollectCharactersFromRoleActions(t, r))
    }
    CollectCharactersFromRoleActions(t, r) {
        for (const o of t.RoleActionList) o.PositionConfig && r.add(o.RoleId)
    }
}
exports.PlotAvg = PlotAvg;
//# sourceMappingURL=PlotAvg.js.map
