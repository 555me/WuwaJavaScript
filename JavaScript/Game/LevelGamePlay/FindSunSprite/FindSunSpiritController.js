"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritController = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    FindSunSpiritById_1 = require("../../../Core/Define/ConfigQuery/FindSunSpiritById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ILevelPlay_1 = require("../../../UniverseEditor/Interface/ILevelPlay"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../../Module/LogReport/LogReportDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    FindSunSpiritModel_1 = require("./FindSunSpiritModel"),
    FindSunSpiritPerformManager_1 = require("./Performance/FindSunSpiritPerformManager");
class FindSunSpiritController {
    static StartFindSunSpirit(e, r, i = 0) {
        const o = ModelManager_1.ModelManager.FindSunSpiritModel;
        o.Config = e, o.ResetTimes = 0, o.OnFindSunSpiritFinish = r;
        var r = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor,
            r = (r && (o.CurrentCameraActor = r, cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(r), Log_1
                    .Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 48, "虚影找日灵，添加当前相机为辅助Actor"), Vector_1.Vector
                .Create()),
            r = (r.FromConfigVector(e.Pos), o.LevelPosition = r, Rotator_1.Rotator.Create()),
            a = e.Direction,
            a = (r.Set(a.Y ?? 0, a.Z ?? 0, a.X ?? 0), o.LevelRotator = r, Quat_1.Quat.Create()),
            t = (r.Quaternion(a), o.LevelQuat = a, new Array);
        for (const i of e.TargetLocationIds) {
            var n, l = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i);
            l && (l = l.Transform) && ((n = new FindSunSpiritModel_1.FindSunSpiritEndTarget)
                .TargetLocation.FromConfigVector(l.Pos), l = l.Rot, n.TargetRotator.Set(l?.Y ?? 0, l?.Z ?? 0, l
                    ?.X ?? 0), t.push(n))
        }
        o.LevelEndTargetList = t, 0 < i && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(i)) && (o
            .UploadInfo = {
                PbDataId: i,
                BlueprintType: r.BlueprintType
            });
        a = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(a, 698343876);
        const _ = e.Id;
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FindSunSpiritGlobalConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(
                "/Game/Aki/GamePlay/FindSunSpirit/DA_FindSunSpiritGlobalConfig.DA_FindSunSpiritGlobalConfig",
                UE.BP_FindSunSpiritGlobalConfig_C, e => {
                    var r, i;
                    e?.IsValid() ? (o.GlobalConfig = e, o.TriggerCooldownTime = e.射击冷却时间, o
                        .FailResetDelayTime = e.失败重置延迟时间, this.mig(!1, _), e = o.UploadInfo, r = o
                        .LevelConfig, e && r && ((i = new LogReportDefine_1
                                .FindSunSpiritStartLogEvent)
                            .i_config_id = e.PbDataId, i.i_id = _, i.s_type_name = e.BlueprintType,
                            i.i_paint_count = r.MaxStep, ControllerHolder_1.ControllerHolder
                            .LogReportController.LogReport(i))) : this.FinishFindSunSpirit()
                })
        })
    }
    static ResetFindSunSpirit(e) {
        var r = ModelManager_1.ModelManager.FindSunSpiritModel;
        if (r.IsGameplayReady) {
            r.IsTriggerCooldown = !1, r.TriggerCooldownTimer?.Remove(), r.TriggerCooldownTimer = void 0, r
                .IsGameFinish = !1, r.IsGameplayReady = !1, r.ResetTimes++;
            const i = r.Config.DifficultyReductionConfig;
            !i || r.ResetTimes < i.LoseTimes || r.LevelConfig.CurrentLevelId === i.SubstituteId ? (this.mig(!0), e?.
                ()) : ((r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(453))
                .FunctionMap.set(1, () => {
                    this.mig(!0), e?.()
                }), r.FunctionMap.set(2, () => {
                    this.mig(!0, i.SubstituteId), e?.()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r))
        }
    }
    static mig(e, r = 0) {
        const i = 0 < r && r !== ModelManager_1.ModelManager.FindSunSpiritModel.LevelConfig?.CurrentLevelId;
        i && this.gAf(r), this.g4f(), UiManager_1.UiManager.IsViewOpen("FindSunSpiritView") ? this.fig(i, e) :
            UiManager_1.UiManager.OpenView("FindSunSpiritView", void 0, () => {
                this.fig(i, e)
            })
    }
    static gAf(e) {
        var r = ModelManager_1.ModelManager.FindSunSpiritModel.GlobalConfig;
        if (r?.IsValid()) {
            var i = new FindSunSpiritModel_1.FindSunSpiritLevelConfig,
                o = (ModelManager_1.ModelManager.FindSunSpiritModel.LevelConfig = i, FindSunSpiritById_1
                    .configFindSunSpiritById.GetConfig(e));
            if (o) try {
                var a = JSON.parse(o.Level),
                    t = (i.CurrentLevelId = e, i.MaxStep = a.MaxTimes ?? -1, i.MaxDropHeight = a.MaxJumpHeight,
                        a.GridConfig),
                    n = t.BoardSize,
                    l = n?.Y ?? 0;
                const w = n?.X ?? 0;
                if (l <= 0 || w <= 0) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48,
                    "虚影找日灵配置关卡大小异常", ["Id", e]);
                else {
                    i.LevelWidth = w, i.LevelHeight = l;
                    var _ = t.Grids,
                        d = _.length,
                        s = new Array(d),
                        v = l - 1,
                        M = [],
                        g = r.扩散影响范围,
                        u = g.Num();
                    for (let e = 0; e < u; e++) {
                        var S = g.Get(e);
                        M.push([S.X, S.Y])
                    }
                    for (let e = 0; e < d; e++) {
                        var c = _[e],
                            f = Math.floor(e / w),
                            p = e + (v - 2 * f) * w,
                            L = c.Type,
                            y = new FindSunSpiritModel_1.FindSunSpiritGrid;
                        switch (y.Type = L, s[p] = y, L) {
                            case ILevelPlay_1.EFindSunSpiritGridType.Empty:
                                y.IsBlock = !1;
                                break;
                            case ILevelPlay_1.EFindSunSpiritGridType.NormalFloor:
                                y.IsBlock = !0;
                                break;
                            case ILevelPlay_1.EFindSunSpiritGridType.MutableFloor:
                                y.IsMutable = !0, y.IsBlock = c.State === ILevelPlay_1.EFindSunSpiritGridState
                                    .Physical;
                                break;
                            case ILevelPlay_1.EFindSunSpiritGridType.BeginFloor:
                                y.IsBlock = !1, i.SunSpiritStartGridIndices.push(p);
                                break;
                            case ILevelPlay_1.EFindSunSpiritGridType.EndFloor:
                                y.IsBlock = !1, i.SunSpiritEndIndex = p
                        }
                        if (L === ILevelPlay_1.EFindSunSpiritGridType.Empty || L === ILevelPlay_1
                            .EFindSunSpiritGridType.NormalFloor || L === ILevelPlay_1.EFindSunSpiritGridType
                            .MutableFloor)
                            if (c.SpreadDevice) {
                                var h = new FindSunSpiritModel_1.FindSunSpiritModifier,
                                    P = (h.GridIndex = p) % w,
                                    C = Math.floor(p / w);
                                h.GridX = P, h.GridY = C;
                                for (const q of M) {
                                    var F, m = P + (q[0] ?? 0),
                                        I = C + (q[1] ?? 0);
                                    m < 0 || m >= w || I < 0 || l <= I || (F = I * w + m, h.ModifyIndexSet.add(
                                        F))
                                }
                                i.ModifierList.push(h)
                            }
                    }
                    i.ModifierList.sort((e, r) => {
                        var i = e.GridX - r.GridX;
                        return 0 != i ? i : r.GridY - e.GridY
                    }), i.SunSpiritStartGridIndices.sort((e, r) => {
                        var i = e % w - r % w;
                        return 0 != i ? i : Math.floor(r / w) - Math.floor(e / w)
                    }), i.GridList = s
                }
            } catch (e) {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("LevelPlay", 48,
                    "虚影找日灵配置异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelPlay", 48, "虚影找日灵配置异常", ["error", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "虚影找日灵配置不存在", ["Id", e])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "虚影找日灵全局配置缺失")
    }
    static g4f() {
        var r = ModelManager_1.ModelManager.FindSunSpiritModel,
            i = r.LevelConfig;
        if (i) {
            var o = i.GridList,
                a = o?.length ?? 0,
                t = i.LevelWidth,
                n = i.LevelHeight,
                l = i.ModifierList?.length ?? 0;
            (a <= 0 || l <= 0 || t <= 0 || n <= 0) && Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48,
                "虚影找日灵配置异常", ["gridLength", a], ["modifierLength", l], ["Width", t], ["Height", n]);
            let e = r.LevelPlay;
            e || (e = new FindSunSpiritModel_1.FindSunSpiritLevelPlay, r.LevelPlay = e);
            var _ = e.GridList,
                d = _.length;
            for (let e = 0; e < a; e++) {
                var s = o[e],
                    v = e >= d ? new FindSunSpiritModel_1.FindSunSpiritGrid : _[e];
                v.Type = s.Type, v.IsBlock = s.IsBlock, v.IsMutable = s.IsMutable, _[e] = v
            }
            e.SunSpiritIndexSet.clear();
            for (const M of i.SunSpiritStartGridIndices) e.SunSpiritIndexSet.add(M);
            e.SunSpiritNum = e.SunSpiritIndexSet.size, e.CurrentStep = 0, e.SelectedModifierIndex = 0
        }
    }
    static fig(e, r) {
        const i = ModelManager_1.ModelManager.FindSunSpiritModel;
        let o = i.PerformManager;
        o || (o = new FindSunSpiritPerformManager_1.FindSunSpiritPerformManager, i.PerformManager = o), o
            .RefreshPerformAsync(e, r)
            .finally(() => {
                i.IsGameplayReady = !0, this.WWf()
            })
    }
    static FinishFindSunSpirit() {
        var e, r, i, o, a = ModelManager_1.ModelManager.FindSunSpiritModel,
            t = a.CurrentCameraActor,
            t = (t && (cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(t), a.CurrentCameraActor =
                    void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 48, "虚影找日灵，移除辅助Actor"),
                ModelManager_1.ModelManager.CreatureModel.GetPlayerId()),
            t = (ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, 698343876), a
                .GameFinishResult);
        t && (e = a.UploadInfo, r = a.LevelPlay, i = a.LevelConfig, e) && r && i && ((o = new LogReportDefine_1
                    .FindSunSpiritFinishLogEvent)
                .i_config_id = e.PbDataId, o.i_id = i.CurrentLevelId, o.s_type_name = e.BlueprintType, o
                .i_paint_count = r.CurrentStep, o.i_count = a.ResetTimes, ControllerHolder_1.ControllerHolder
                .LogReportController.LogReport(o)), ModelManager_1.ModelManager.FindSunSpiritModel
            .OnFindSunSpiritFinish?.(t), this.pAf(t)
    }
    static pAf(e) {
        var r = ModelManager_1.ModelManager.FindSunSpiritModel;
        r.GlobalConfig = void 0, r.Config = void 0, r.LevelPosition = void 0, r.LevelRotator = void 0, r
            .ResetTimes = 0, r.IsGameFinish = !1, r.GameFinishResult = !1, r.OnFindSunSpiritFinish = void 0, r
            .LevelConfig = void 0, r.IsGameplayReady = !1, r.LevelPlay = void 0, r.PerformManager?.ClearPerform(!e),
            r.PerformManager = void 0, r.UploadInfo = void 0, r.IsTriggerCooldown = !1, r.TriggerCooldownTime = 0, r
            .TriggerCooldownTimer?.Remove(), r.TriggerCooldownTimer = void 0, r.FailResetDelayTime = 0
    }
    static SelectModifier(e) {
        var r, i, o, a, t = ModelManager_1.ModelManager.FindSunSpiritModel;
        t.IsGameplayReady && (i = t.LevelConfig, r = t.LevelPlay, t = t.PerformManager, o = (i = i.ModifierList)
            .length, r) && 1 < o && (a = r.SelectedModifierIndex, e = e ? r.SelectedModifierIndex + 1 : r
            .SelectedModifierIndex - 1, r.SelectedModifierIndex = e = (e + o) % o, t.SelectModifier(i[a]
                .GridIndex, i[e].GridIndex))
    }
    static TriggerModifierAndFindPaths() {
        var e = ModelManager_1.ModelManager.FindSunSpiritModel;
        if (e.IsGameplayReady && !e.IsTriggerCooldown) {
            var r = e.LevelConfig,
                i = e.LevelPlay,
                o = e.PerformManager,
                a = r.ModifierList[i.SelectedModifierIndex],
                t = i.GridList;
            for (const l of a.ModifyIndexSet) {
                var n = t[l];
                n.IsMutable && (n.IsBlock = !n.IsBlock)
            }
            o.TriggerModifier(a.GridIndex);
            o = this.WWf();
            if (i.CurrentStep++, o)
                for (const _ of o) i.SunSpiritIndexSet.delete(_[0]);
            return i.SunSpiritIndexSet.size <= 0 ? (e.IsGameFinish = !0, e.GameFinishResult = !0) : i.CurrentStep >=
                r.MaxStep && (e.IsGameFinish = !0, e.GameFinishResult = !1), o
        }
    }
    static IsTriggerCooldown() {
        return ModelManager_1.ModelManager.FindSunSpiritModel.IsTriggerCooldown
    }
    static StartTriggerCooldown() {
        const e = ModelManager_1.ModelManager.FindSunSpiritModel;
        e.IsTriggerCooldown = !0, e.TriggerCooldownTimer?.Remove(), e.TriggerCooldownTimer = void 0, e
            .TriggerCooldownTimer = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                e.TriggerCooldownTimer = void 0, e.IsTriggerCooldown = !1
            }, e.TriggerCooldownTime)
    }
    static async PlaySunSpiritPerformAsync(e) {
        await ModelManager_1.ModelManager.FindSunSpiritModel.PerformManager.PlaySunSpiritPerformAsync(e)
    }
    static WWf() {
        var e = ModelManager_1.ModelManager.FindSunSpiritModel,
            r = e.LevelConfig,
            i = e.LevelPlay,
            o = e.PerformManager,
            a = new Array,
            t = r.SunSpiritEndIndex;
        for (const _ of i.SunSpiritIndexSet) {
            var n = this.vAf(_, t),
                l = n.length;
            1 < l && (n[l - 1] === t ? (a.push(n), o.ShowGuideLine(n, !0)) : o.ShowGuideLine(n, !1))
        }
        return a.length <= 0 ? void 0 : a
    }
    static vAf(e, r) {
        var i = [];
        let o = e;
        for (; 0 <= o && (i.push(o), o !== r);) o = this.yAf(o);
        if (i.length <= 1) return i;
        var a = i.length - 1,
            t = [];
        t.push(i[0]);
        for (let e = 1; e < a; e++) {
            var n = i[e];
            i[e + 1] - n == 1 && n - i[e - 1] == 1 || t.push(n)
        }
        return t.push(i[a]), t
    }
    static yAf(e) {
        var r, i = ModelManager_1.ModelManager.FindSunSpiritModel,
            o = i.LevelConfig.LevelWidth,
            a = i.LevelConfig.MaxDropHeight,
            t = i.LevelPlay.GridList,
            n = t.length,
            i = e + 1;
        if (n <= i || i % o == 0) return -1;
        if (t[i].IsBlock) return n <= (r = i + o) || t[r].IsBlock || i < n && t[e + o].IsBlock ? -1 : r;
        let l = 0,
            _ = !1,
            d = i,
            s = i - o;
        for (; 0 <= s && s < n && !(0 < a && l > a);) {
            if (t[s].IsBlock) {
                _ = !0;
                break
            }
            l++, d = s, s -= o
        }
        return _ ? d : -1
    }
}
exports.FindSunSpiritController = FindSunSpiritController;
//# sourceMappingURL=FindSunSpiritController.js.map
