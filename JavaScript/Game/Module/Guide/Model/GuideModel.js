"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuideModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GuideController_1 = require("../GuideController"),
    GuideTestUtil_1 = require("../GuideTestUtil"),
    GuideGroupInfo_1 = require("./GuideGroupInfo");
class GuideModel extends ModelBase_1.ModelBase {
        constructor() {
            super(...arguments), this.IsGmInvoke = !1, this.ShouldBlockGuideBecauseUiNotRender = !1, this.BJt =
                void 0, this.bJt = void 0, this.CurrentGroupMap = void 0, this.FocusGroupMapByView = void 0, this
                .qJt = void 0, this.GJt = void 0, this.NJt = void 0, this.OJt = !1, this.kJt = void 0, this.FJt = 0,
                this.VJt = i => {
                    for (let i = 0; i < this.qJt.length; i++) this.qJt[i].Tick(TimerSystem_1.MIN_TIME) && (this.qJt
                        .splice(i, 1), this.TryPauseTimer(), i--)
                }
        }
        get IsGuideLockingInput() {
            return 0 < this.FJt
        }
        AddGuideLockInput() {
            this.FJt++ || this.HJt()
        }
        RemoveGuideLockInput() {
            --this.FJt || this.HJt()
        }
        HJt() {
            UiLayer_1.UiLayer.SetShowNormalMaskLayer(this.IsGuideLockingInput, "Guide"), ModelManager_1.ModelManager
                .InputDistributeModel?.RefreshInputDistributeTag()
        }
        OnInit() {
            this.bJt = new Set, this.BJt = new Set;
            for (const i of ConfigManager_1.ConfigManager.GuideConfig.GetAllGroup()) i.ResetInDungeon && this.BJt
                .add(i.Id);
            return this.CurrentGroupMap = new Map, this.kJt = new Map([
                [4, void 0],
                [1, void 0]
            ]), this.FocusGroupMapByView = new Map, this.FJt = 0, !(this.IsGmInvoke = !1)
        }
        CheckGuideInfoExist(i) {
            return this.CurrentGroupMap.has(i)
        }
        static IsLocked() {
            return GuideModel.IsGmLock || GuideModel.IsLock
        }
        SetLock(i) {
            i !== GuideModel.IsLock && (i && this.ClearAllGroup(), GuideModel.IsLock = i)
        }
        SetGmLock(i) {
            i !== GuideModel.IsGmLock && (i && this.ClearAllGroup(), GuideModel.IsGmLock = i)
        }
        AddTutorialInfo(i) {
            this.qJt || (this.qJt = []), this.qJt.push(i), this.GJt || (this.GJt = TimerSystem_1.GameplayTimerSystem
                .Forever(this.VJt, TimerSystem_1.MIN_TIME)), this.TryShowTutorial()
        }
        TryShowTutorial() {
            var i;
            this.qJt.length <= 0 || (i = this.qJt[this.qJt.length - 1], this.NJt && (2 === this.NJt.TipState || i
                .TutorialTip && 1 !== this.NJt.TipState)) || this.jJt(i)
        }
        jJt(i) {
            this.NJt = i, UiManager_1.UiManager.IsViewOpen("GuideTutorialTipsView") && UiManager_1.UiManager
                .CloseView("GuideTutorialTipsView"), this.NJt.TutorialTip ? (this.WJt(), UiManager_1.UiManager
                    .OpenView("GuideTutorialTipsView", this.NJt)) : (this.TryPauseTimer(), this
                    .TryShowGuideTutorialView())
        }
        async M8_() {
            var i = void 0 !== await UiManager_1.UiManager.OpenViewAsync("TutorialView");
            this.OJt = !i && !UiManager_1.UiManager.IsViewOpen("TutorialView"), i && (this.qJt.length = 0, this
                .NJt = void 0, this.TryPauseTimer())
        }
        TryShowGuideTutorialView(i = !1) {
            if (i && this.AreMultipleTutorialsQueued()) this.M8_();
            else if (this.NJt?.IsOverrideGuideTutorialView) {
                i = {
                    TutorialId: this.NJt.GuideId
                };
                UiManager_1.UiManager.OpenView("TutorialView", i, i => {
                    this.OJt = !i && !UiManager_1.UiManager.IsViewOpen("TutorialView");
                    i = UiManager_1.UiManager.GetViewByName("TutorialView");
                    i && (i.IsOpenedByGuide = !0)
                })
            } else {
                const e = 0 === (ConfigManager_1.ConfigManager.GuideConfig.GetGuideTutorial(this.NJt?.GuideId ?? 0)
                    ?.ShowLayer ?? 0) ? "GuideTutorialView" : "GuideTutorialPopView";
                UiManager_1.UiManager.OpenView(e, this.NJt, i => {
                    this.OJt = !i && !UiManager_1.UiManager.IsViewOpen(e)
                })
            }
        }
        ShowFailedOpenTutorialView() {
            this.OJt && this.TryShowGuideTutorialView()
        }
        ClipTipState() {
            for (const i of this.qJt) 0 === i.TipState && (i.TipState = 1)
        }
        RemoveCurrentTutorialInfo() {
            var i = this.qJt.indexOf(this.NJt);
            this.NJt = void 0, 0 <= i && (this.qJt[i].StopGuide(), this.qJt.splice(i, 1), this.TryPauseTimer())
        }
        HaveCurrentTutorial() {
            return void 0 !== this.NJt
        }
        AreMultipleTutorialsQueued() {
            return 1 < (this.qJt?.length ?? 0)
        }
        TryPauseTimer() {
            this.GJt && !this.GJt.IsPause() && (0 === this.qJt.length || this.NJt && 2 === this.NJt.TipState) &&
                TimerSystem_1.GameplayTimerSystem.Pause(this.GJt)
        }
        WJt() {
            this.GJt && this.GJt.IsPause() && this.qJt.length && (!this.NJt || 2 !== this.NJt.TipState) && (
                TimerSystem_1.GameplayTimerSystem.Has(this.GJt) ? TimerSystem_1.GameplayTimerSystem.Resume(this
                    .GJt) : this.GJt = TimerSystem_1.GameplayTimerSystem.Forever(this.VJt, TimerSystem_1
                    .MIN_TIME))
        }
        BreakTypeViewStep(i) {
            this.kJt.get(i)
                ?.SwitchState(3), this.kJt.set(i, void 0)
        }
        OpenGuideView(i) {
            var e = i.Config.ContentType;
            this.kJt.set(e, i), 4 === e ? UiManager_1.UiManager.OpenView("GuideFocusView", i) : UiManager_1
                .UiManager.OpenView("GuideTipsView", i)
        }
        RemoveStepViewSingletonMap(i) {
            var e = i.Config.ContentType;
            this.kJt.get(e) === i && this.kJt.set(e, void 0)
        }
        EnsureCurrentDungeonId() {
            var i, e, t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            for ([i, e] of this.CurrentGroupMap) GuideModel.CheckDungeonAvailable(i, t) || (e.Reset(), this
                .CurrentGroupMap.delete(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16,
                    "进入副本时清除不属于当前副本的引导数据", ["groupId", i]));
            for (const r of this.BJt) GuideModel.CheckDungeonAvailable(r, t) && GuideController_1.GuideController
                .ResetFinishedGuide(r)
        }
        GmResetAllGuideGroup() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16,
                "通过GM命令清除了本地缓存的所有已完成引导数据, 同时所有执行中引导状态被重置, 重登后恢复"), this.bJt.clear(), this.ClearAllGroup()
        }
        ClearAllGroup() {
            this.CurrentGroupMap.forEach(i => {
                i.Reset()
            }), this.CurrentGroupMap.clear()
        }
        FinishGroup(i) {
            var e = this.CurrentGroupMap.get(i);
            e && (e.Reset(), this.CurrentGroupMap.delete(i)), this.bJt.add(i)
        }
        ResetFinishedGuide(i) {
            this.bJt.delete(i)
        }
        IsGroupFinished(i) {
            return this.bJt?.has(i)
        }
        CanGroupInvoke(i) {
            return !this.IsGroupFinished(i) || this.IsGroupCanRepeat(i)
        }
        IsGroupCanRepeat(i) {
            var e = ConfigManager_1.ConfigManager.GuideConfig.GetLimitRepeatStepSetOfGroup(i);
            return 0 === e.size || !(e.has(-1) || this.CheckGuideInfoExist(i) && this.CurrentGroupMap.get(i)
                .HasAnyFinishedStep(e))
        }
        TryGetGuideGroup(e) {
            if (this.CheckGuideInfoExist(e)) return this.CurrentGroupMap.get(e);
            if (GuideModel.IsLocked()) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "引导当前处于屏蔽状态, 无法创建");
            else {
                var t = ConfigManager_1.ConfigManager.GuideConfig.GetGroup(e);
                if (t)
                    if (this.CanGroupInvoke(e)) {
                        var r, o, s = [];
                        for ([r, o] of this.CurrentGroupMap) {
                            var u = ConfigManager_1.ConfigManager.GuideConfig.GetGroup(r);
                            if (void 0 === u) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64,
                                "当前引导组缓存不存在客户端配置", ["组Id", r]));
                            if (u.Priority > t.Priority) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                "Guide", 16, "引导组当前缓存中存在更高优先级的引导, 不能触发新引导", ["当前组Id", e], ["高优先级组Id", r]
                                ));
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "新引导组优先级校验通过", ["当前组Id", r], [
                                "新组Id", e
                            ], ["当前步骤Id", o.CurrentGuideStep?.Id], ["当前组ExcludeStepIdSet", o
                                .BreakExcludeStepIdSet
                            ]);
                            let i = o.CurrentGuideStep?.Id ?? 0;
                            0 === i && (i = o.StepInfoList[0]?.Id ?? 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                                "Guide", 95, "[TryGetGuideGroup.优先级校验] 当前引导步骤为0，使用第一个步骤Id", ["当前组Id", r], [
                                    "第一个步骤Id", i
                                ]), o.BreakExcludeStepIdSet?.has(i) && s.push(r)
                        }
                        var i = t.OnlineMode;
                        if (GuideController_1.GuideController.CheckAvailableWhenOnline(i)) {
                            var d = t.OpenLimitCondition;
                            if (!d || this.IsGmInvoke || ControllerHolder_1.ControllerHolder.LevelGeneralController
                                .CheckCondition(d.toString(), void 0)) {
                                var a = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                                if (GuideModel.CheckDungeonAvailable(e, a)) {
                                    if (0 < s.length)
                                        for (const h of s) this.CurrentGroupMap.get(h)
                                            .Reset(), this.CurrentGroupMap.delete(h), Log_1.Log.CheckInfo() && Log_1
                                            .Log.Info("Guide", 95, "当前引导组优先级低于新引导组，且配置了BreakExcludeStepId，当前引导组被重置",
                                                ["当前组Id", h], ["新组Id", e]);
                                    var n = new GuideGroupInfo_1.GuideGroupInfo(e);
                                    return this.CurrentGroupMap.set(n.Id, n), Log_1.Log.CheckDebug() && Log_1.Log
                                        .Debug("Guide", 16, "创建引导组数据成功", ["组Id", e]), n
                                }
                                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "引导组的副本Id与当前所在副本不匹配", ["组Id",
                                    e], ["当前所在副本Id", a])
                            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "引导组的入队条件组不通过", ["组Id", e],
                                ["conditionGroupId", d])
                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 64, "引导组用于是否联机的情况不匹配", ["组Id", e], [
                            "OnlineMode", i
                        ], ["是否处于联机", ModelManager_1.ModelManager.GameModeModel.IsMulti])
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "引导组服务端已记录完成且未配置为可重复完成, 不能重复执行", [
                        "组Id", e
                    ]);
                else Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16, "引导组的客户端配置不存在, 无法创建", ["组Id", e])
            }
        }
        SwitchGroupState(i, e) {
            var t = this.CurrentGroupMap.get(i);
            t ? t.SwitchState(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16,
                "[SwitchGroupState] 引导组数据未创建", ["组Id", i], ["groupState", e])
        }
        CheckGroupStatus(i, e, t) {
            if (!this.bJt) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16, "无法判定引导组状态, 引导数据尚未初始化", [
                "groupId", i
            ], ["status", e], ["operator", t]), !1;
            if (!ConfigManager_1.ConfigManager.GuideConfig.GetGroup(i)) return Log_1.Log.CheckError() && Log_1.Log
                .Error("Guide", 16, "不存在ID的引导组数据, 请策划检查配置是否有误！", ["组Id", i]), !1;
            let r = 0;
            return this.bJt.has(i) ? r = 4 : (i = this.CurrentGroupMap.get(i)) && (r = i.StateMachine.CurrentState),
                GuideModel.KJt(r, e, t)
        }
        static KJt(i, e, t) {
            return "" === t ? i === e : "!=" === t ? i !== e : ">" === t ? e < i : ">=" === t ? e <= i : "<" === t ?
                i < e : "<=" === t && i <= e
        }
        OnClear() {
            return this.bJt.clear(), this.CurrentGroupMap.clear(), this.BJt.clear(), this.FocusGroupMapByView
                .clear(), this.qJt && (this.qJt.length = 0), this.GJt && TimerSystem_1.GameplayTimerSystem.Remove(
                    this.GJt), this.bJt = void 0, this.CurrentGroupMap = void 0, this.BJt = void 0, this.qJt =
                void 0, this.NJt = void 0, this.GJt = void 0, !(this.OJt = !1)
        }
        GetRunningGroupIdList() {
            var i, e, t = [];
            for ([i, e] of this.CurrentGroupMap) e.CheckIsGuideRunning() && t.push(i);
            return t
        }
        GetRunningWithoutPendingGroupIdList() {
            var i, e, t = [];
            for ([i, e] of this.CurrentGroupMap) e.CheckIsGuideRunningWithoutPending() && t.push(i);
            return t
        }
        AddFocusGuideGroupToView(e) {
            var i, t;
            e?.CurrentGuideStep && 4 === e.CurrentGuideStep.Config.ContentType && (i = ConfigManager_1.ConfigManager
                .GuideConfig.GetGuideFocus(e.CurrentGuideStep.Id)) && (i = i.ViewName, this.FocusGroupMapByView
                .has(i) ? (t = this.FocusGroupMapByView.get(i))
                .find(i => i.Id === e.Id) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74,
                    "尝试添加已存在的引导组到View", ["组Id", e.Id], ["View", i]) : t.push(e) : this.FocusGroupMapByView.set(
                    i, [e]))
        }
        RemoveFocusGuideGroupFromView(e) {
            var i, t, r;
            e?.CurrentGuideStep && 4 === e.CurrentGuideStep.Config.ContentType && (i = ConfigManager_1.ConfigManager
                .GuideConfig.GetGuideFocus(e.CurrentGuideStep.Id)) && (i = i.ViewName, this.FocusGroupMapByView
                .has(i) ? 0 <= (r = (t = this.FocusGroupMapByView.get(i))
                    .findIndex(i => i.Id === e.Id)) ? t.splice(r, 1) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Guide", 74, "尝试从View中移除不存在的引导组", ["组Id", e.Id], ["View", i]) : Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Guide", 74, "尝试从不存在的View中移除引导组", ["组Id", e.Id], ["View", i]))
        }
        FinishFocusGuideGroupOnView(i) {
            var e = this.FocusGroupMapByView.get(i);
            if (e && 0 !== e.length) {
                for (const t of e) this.FinishGroup(t.Id);
                this.FocusGroupMapByView.delete(i)
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74, "尝试结束不存在的引导组", ["View", i])
        }
        static GetAvailableDungeonIdList(i) {
            i = ConfigManager_1.ConfigManager.GuideConfig?.GetGroup(i);
            if (!i) return [];
            if (!i.DungeonSets || 0 === i.DungeonSets.length) return i.DungeonId;
            var e = new Set;
            for (const r of i.DungeonSets) {
                var t = ConfigManager_1.ConfigManager.GuideConfig?.GetGuideDungeonSet(r);
                if (t)
                    for (const o of t.DungeonIdList) e.add(o)
            }
            return Array.from(e)
        }
        static CheckDungeonAvailable(i, e, t = !1) {
            if (GuideTestUtil_1.GuideTestUtil.CheckIsTestGroup(i)) return !0;
            i = ConfigManager_1.ConfigManager.GuideConfig?.GetGroup(i);
            if (i) {
                if (!i.DungeonSets || 0 === i.DungeonSets.length) return i.DungeonId.includes(e);
                for (const o of i.DungeonSets) {
                    var r = ConfigManager_1.ConfigManager.GuideConfig?.GetGuideDungeonSet(o);
                    if (r && this.$dC(r, e, t)) return !0
                }
            }
            return !1
        }
        static CheckDungeonAvailableForSetDefine(i, e, t = !1) {
            var r = ConfigManager_1.ConfigManager.GuideConfig?.GetGuideDungeonSet(i);
            return r ? !!this.$dC(r, e, t) : (t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95,
                    "[CheckDungeonAvailableForSetDefine] FALSE 类型集合不存在", ["setDefineId", i], ["dungeonId", e]),
                !1)
        }
        static $dC(i, e, t = !1) {
            if (i.ExcludeIdList.includes(e)) t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95,
                "[TypeSet] FALSE 引导组副本Id在排除列表中", ["组Id", i.StrId], ["副本Id", e]);
            else {
                if (i.DungeonIdList.includes(e)) return t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95,
                    "[TypeSet] TRUE 引导组副本Id在包含列表中", ["组Id", i.StrId], ["副本Id", e]), !0;
                var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(e);
                if (r) {
                    for (const s of i.DungeonTypeSetList) {
                        var o = ConfigManager_1.ConfigManager.GuideConfig?.GetGuideDungeonTypeSet(s);
                        if (o && (o.InstType === r.InstType && o.InstSubType === r.InstSubType)) return t && Log_1
                            .Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "[TypeSet] TRUE 引导组副本Id在类型集合中", [
                                    "组Id", i.StrId
                                ], ["副本Id", e], ["副本类型", r.InstType], ["副本子类型", r.InstSubType], ["类型集合Id", o
                                .Id], ["类型集合类型", o.InstType], ["类型集合子类型", o.InstSubType]), !0
                    }
                    t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "[TypeSet] FALSE 引导组副本Id在类型集合中未找到",
                        ["组Id", i.StrId], ["副本Id", e], ["副本类型", r.InstType], ["副本子类型", r.InstSubType])
                }
            }
            return !1
        }
    }(exports.GuideModel = GuideModel)
    .IsLock = !1, GuideModel.IsGmLock = !1;
//# sourceMappingURL=GuideModel.js.map
