"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RollBlockController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TickProcessSystem_1 = require("../../../Core/Tick/TickProcessSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneItemJigsawBaseComponent_1 = require("../../NewWorld/SceneItem/Jigsaw/SceneItemJigsawBaseComponent"),
    UiManager_1 = require("../../Ui/UiManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    RbBlockComponent_1 = require("./RbBlockComponent"),
    RollBlockDefind_1 = require("./RollBlockDefind"),
    COMMON_FORCE_FEEDBACK_PATH = "/Game/Aki/Character/Role/Common/Data/GamePadShake/CommonShake/FF_Common_Lv1.FF_Common_Lv1";
class RollBlockGameplayInfo {
    constructor(o) {
        if (this.GroupId = 0, this.Difficulty = 0, this.TotalDifficulty = 0, this.IsMainController = !1, this.EntityIds = [], this.InitVisibleEntityIds = [], this.Forward = void 0, this.Right = void 0, this.RollBlockEntities = [], this.TmpVec = void 0, this.TmpRot = void 0, this.HasTipActorNum = 0, this.Width = 0, this.Height = 0, this.AvailableInputs = [], this.IndexedEntityMap = new Map, this.ShowTipsInputCount = 0, this.ShowedTips = !1, this.MultiBlock = !1, this.CameraTag = void 0, this.InitState = "无", this.GroupId = o.S9n, this.Difficulty = o.ljn, this.TotalDifficulty = o.wkf, this.IsMainController = o.htm, this.EntityIds = [], void 0 !== o.wJf)
            for (const t of o.wJf) this.EntityIds.push(MathUtils_1.MathUtils.LongToNumber(t));
        if (void 0 !== o.LJf)
            for (const l of o.LJf) this.InitVisibleEntityIds.push(MathUtils_1.MathUtils.LongToNumber(l));
        this.Width = o.rdf ?? 0, this.Height = o.odf ?? 0, this.ShowTipsInputCount = o.ndf ?? 0, this.CameraTag = o.LIf ?? void 0;
        for (const e of o.VSm) void 0 !== e.XDs?.Nfu && this.AvailableInputs.push(e.XDs?.Nfu);
        void 0 !== o.g8n && (this.TmpRot = Rotator_1.Rotator.Create(o.g8n.Y ?? 0, o.g8n.Z ?? 0, o.g8n.X ?? 0), this.Forward = Vector_1.Vector.Create(new UE.Quat(this.TmpRot.ToUeRotator()).GetRightVector()), this.Forward.Normalize(), this.Forward.MultiplyEqual(-1), this.Right = Vector_1.Vector.Create(new UE.Quat(this.TmpRot.ToUeRotator()).GetForwardVector()), this.Right.Normalize(), this.TmpVec = Vector_1.Vector.Create(o.l9_?.X ?? 0, o.l9_?.Y ?? 0, o.l9_?.Z ?? 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RollBlock", 31, "[RollBlockGameplayInfo] 玩法中心位置", ["Loc", this.TmpVec])
    }
}
class RollBlockController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[RollBlockController] 初始化"), ResourceSystem_1.ResourceSystem.LoadAsync(RollBlockDefind_1.RB_CONFIG_DA_PATH, UE.BP_RollBlockGameplaySetting_C, o => {
            o ? this.GameplaySetting = o : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[RollBlockController] 配置加载失败", ["Path", RollBlockDefind_1.RB_CONFIG_DA_PATH])
        }), ResourceSystem_1.ResourceSystem.LoadAsync(COMMON_FORCE_FEEDBACK_PATH, UE.KuroForceFeedbackEffect, o => {
            o ? this.hXf = o : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[RollBlockController] 通用震动配置加载失败", ["Path", COMMON_FORCE_FEEDBACK_PATH])
        }), !0
    }
    static EnterRollBlockGameplay(o, t = !1) {
        var l;
        void 0 === this.GameplaySetting ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] GameplaySetting未加载完成") : void 0 === (l = o.YVn?.w5n) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] IncId未定义") : this.Etm.has(l) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] IncId重复", ["IncId", l]) : void 0 === o.YVn ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] Proto_Info未定义", ["IncId", l]) : (o = new RollBlockGameplayInfo(o.YVn), this.Itm && o.IsMainController ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] IsMainController重复", ["IncId", l], ["GroupId", o.GroupId], ["Difficulty", o.Difficulty]) : void 0 === o.Forward || void 0 === o.Right ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[EnterRollBlockGameplay] Forward或Right未定义", ["IncId", l], ["Forward", o.Forward], ["Right", o.Right]) : (this.Itm = o.IsMainController, this.Itm && (this.Ttm = l, t || (this.Kff = 0), this.Qff = 0, this.gFf = !1, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.IJt), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRollBlockDifficultyChanged, o.Difficulty)), 0 === this.Etm.size && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.Ecu), this.Etm.set(l, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[EnterRollBlockGameplay] EnterRollBlockGameplay成功", ["IncId", l], ["GroupId", o.GroupId], ["Difficulty", o.Difficulty], ["IsMainController", o.IsMainController], ["EntityIds", o.EntityIds], ["InitVisibleEntityIds", o.InitVisibleEntityIds]), t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(215), 0 !== o.CameraTag && t?.AddTag(o.CameraTag), o.InitState = "进入", this.Rtm(l), !this.ydd && o.IsMainController && (UiManager_1.UiManager.OpenView("RollBlockView"), t?.AddTag(698343876)), this.ESm.clear(), this.MSm = void 0))
    }
    static ExitRollBlockGameplay(o, t = !1) {
        var l = this.Etm.get(o);
        if (void 0 === l) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[ExitRollBlockGameplay] IncId不存在", ["IncId", o]);
        else {
            this.Etm.delete(o), l.IsMainController && (this.Itm = !1, this.Ttm = void 0);
            var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(215),
                t = (0 !== l.CameraTag && e?.RemoveTag(l.CameraTag), !t && l.IsMainController && (UiManager_1.UiManager.CloseView("RollBlockView"), e?.RemoveTag(698343876)), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, this.CFf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.CFf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OpenView, this.IJt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.IJt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), this.yQ1.get(o));
            if (void 0 !== t) {
                for (var [i, n] of t) EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, n);
                this.yQ1.delete(o)
            }
        }
    }
    static UpdateRollBlockGameplayInfo(o) {
        var t = o.w5n;
        if (void 0 === t) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] IncId未定义");
        else {
            var l = this.Etm.get(t);
            if (void 0 === l) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] IncId不存在", ["IncId", t]);
            else {
                var e = new RollBlockGameplayInfo(o);
                this.Itm = e.IsMainController, this.Itm && (this.Ttm = t), e.MultiBlock = l.MultiBlock, this.Etm.set(t, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] 更新玩法信息", ["IncId", t], ["Info", o]);
                for (const r of e.EntityIds) {
                    var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(r)?.Entity;
                    void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] Entity不存在", ["IncId", t], ["EntityId", r]) : void 0 === i.GetComponent(215) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] BaseTagComponent不存在", ["IncId", t], ["EntityId", r]) : void 0 === (i = i.GetComponent(328)) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] rbBaseComponent不存在", ["IncId", t], ["EntityId", r]) : i.RegisterToGameplay(t)
                }
                for (const c of e.InitVisibleEntityIds) {
                    var n = ModelManager_1.ModelManager.CreatureModel.GetEntity(c)?.Entity;
                    void 0 === n ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] Entity不存在", ["IncId", t], ["EntityId", c]) : void 0 === n.GetComponent(215) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] BaseTagComponent不存在", ["IncId", t], ["EntityId", c]) : void 0 === (n = n.GetComponent(328)) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[UpdateCurRollBlockGameplayInfo] rbBaseComponent不存在", ["IncId", t], ["EntityId", c]) : n.RegisterToGameplay(t)
                }
            }
        }
    }
    static OnClickMoveInput(o, t) {
        var l;
        !this.ydd && (l = this.Etm.get(this.Ttm), this.SSm(o, t), o === this.MSm && 0 === t || void 0 !== this.MSm && l?.AvailableInputs.includes(RollBlockDefind_1.Input2RbGridDirection.get(this.MSm)) && 1 === t) && this.xtm()
    }
    static SSm(o, t) {
        0 === t ? (void 0 === this.MSm && (this.MSm = o), this.ESm.add(o)) : (this.ESm.delete(o), this.MSm === o && (this.MSm = 0 < this.ESm.size ? [...this.ESm][0] : void 0)), void 0 !== this.MSm ? this.Btm = RollBlockDefind_1.Input2RbGridDirection.get(this.MSm) : this.Btm = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[Input] InputDir", ["Name", o], ["ActionType", t], ["CurrentKey", this.MSm], ["InputDir", this.Btm], ["PressedKey", this.ESm])
    }
    static OnClickTip() {
        var o;
        this.ydd || this.pct || (void 0 === (o = this.Etm.get(this.Ttm)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[OnClickTip] IncId不存在", ["IncId", this.Ttm]) : 0 < o.HasTipActorNum ? Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickTip] 已经有虚影方块") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickTip]"), (o = Protocol_1.Aki.Protocol.iRm.create()).w5n = this.Ttm, o.Sps = !0, Net_1.Net.Call(23951, o, o => {
            if (this.pct = !1, void 0 !== o) {
                switch (o.Cvs) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_RollBlockHintAlreadyActive:
                        break;
                    default:
                        Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnClickTip] Proto_RollBlockToggleHintRequest失败", ["errorCode", o.Cvs])
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickTip] Proto_RollBlockToggleHintRequest成功")
            }
        }), this.pct = !0))
    }
    static OnClickReset() {
        var o;
        this.ydd || this.pct || (this.ydd = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRollBlockReseting, "开始"), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickReset] 重置操作开始"), (o = Protocol_1.Aki.Protocol.Vem.create()).w5n = this.Ttm, Net_1.Net.Call(20861, o, o => {
            void 0 !== o && (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[OnClickReset] Proto_RollBlockResetGamePlayRequest失败", ["errorCode", o.Cvs]), this.ydd = !1, ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(o.Cvs, []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRollBlockReseting, "失败")) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRollBlockReseting, "成功"), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickReset] Proto_RollBlockResetGamePlayRequest成功")))
        }))
    }
    static OnClickEsc() {
        var o;
        this.ydd || this.pct || (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickEsc]"), (o = Protocol_1.Aki.Protocol.eRm.create()).w5n = this.Ttm, Net_1.Net.Call(24169, o, o => {
            this.pct = !1, void 0 !== o && (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnClickEsc] Proto_RollBlockExitGamePlayRequest失败", ["errorCode", o.Cvs]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickEsc] Proto_RollBlockExitGamePlayRequest成功"))
        }), this.pct = !0)
    }
    static OnClickSwitch() {
        var o, t;
        this.ydd || this.pct || (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickSwitch]"), (o = this.Etm.get(this.Ttm)?.MultiBlock) ? ((t = Protocol_1.Aki.Protocol.oRm.create()).w5n = this.Ttm, Net_1.Net.Call(21931, t, o => {
            var t;
            this.pct = !1, void 0 !== o && (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnClickSwitch] Proto_RollBlockSwitchControlBlockRequest失败", ["errorCode", o.Cvs]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickSwitch] Proto_RollBlockSwitchControlBlockRequest成功"), t = MathUtils_1.MathUtils.LongToNumber(o.aRm), void 0 !== (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity?.GetComponent(328)) && (t.IsMainController = !1), t = MathUtils_1.MathUtils.LongToNumber(o.hRm), void 0 !== (o = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity?.GetComponent(328)) && (o.IsMainController = !0)))
        }), this.pct = !0) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickSwitch] 单方块玩法不支持切换控制方块", ["MultiBlock", o]))
    }
    static OnNotifyGameplayReset(o) {
        var t = o.YVn.w5n;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnNotifyGameplayReset] IncId未定义") : (void 0 !== this.Etm.get(t) && this.ExitRollBlockGameplay(t, !0), (t = Protocol_1.Aki.Protocol.Nem.create()).YVn = o.YVn, this.EnterRollBlockGameplay(t, !0), this.ydd = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickReset] 重置操作完成", ["IncId", o.YVn.w5n]))
    }
    static OnNotifyAvailableInputsChange(o) {
        var t = this.Etm.get(o.w5n);
        if (t) {
            t.AvailableInputs = [];
            for (const l of o.VSm) void 0 !== l.XDs?.Nfu && (t.AvailableInputs.push(l.XDs.Nfu), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RollBlock", 31, "[OnNotifyAvailableInputsChange] 可用输入", ["Direction", l.XDs.Nfu])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[OnNotifyAvailableInputsChange] IncId不存在", ["IncId", o.w5n])
    }
    static xtm() {
        if (!this.pct)
            if (void 0 === this.Btm) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnClickMove] InputDir未定义");
            else if (this.Zbm()) Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickMove] 方块正在移动，忽略此次输入", ["InputDir", this.Btm]);
        else if (this.Etm.get(this.Ttm)?.AvailableInputs.includes(this.Btm)) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickMove] OnClickMove", ["InputDir", this.Btm]);
            var o = Protocol_1.Aki.Protocol.Xem.create();
            o.w5n = this.Ttm;
            const l = Protocol_1.Aki.Protocol.ytm.create();
            l.Nfu = this.Btm, o.BWn = {
                XDs: l
            }, Net_1.Net.Call(20805, o, o => {
                this.pct = !1, void 0 !== o && (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnClickMove] Proto_RollBlockInputRequest失败", ["errorCode", o.Cvs]), o = RollBlockDefind_1.RbGridDirection2Input.get(l.Nfu)) && o === this.MSm && this.SSm(o, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickMove] Proto_RollBlockInputRequest成功"), this.Qff = 0, this.Kff++, o = this.Etm.get(this.Ttm), this.Kff > o.ShowTipsInputCount) && !o.ShowedTips && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowRollBlockTips), o.ShowedTips = !0)
            }), this.pct = !0
        } else {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnClickMove] 当前方向不可用，忽略此次输入", ["InputDir", this.Btm]), this.Qff++, this.hXf && Info_1.Info.IsInGamepad() && !ModelManager_1.ModelManager.ControlScreenModel?.IsTouching && ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(this.hXf, FNameUtil_1.FNameUtil.GetDynamicFName("RollBlock"), !1, !1, !1, "RollBlockController");
            for (const e of this.Etm.get(this.Ttm)?.RollBlockEntities ?? [])
                if (e.IsMainController) {
                    var t = e.Entity.GetComponent(215);
                    t?.RemoveTag(906967761), t?.AddTag(906967761);
                    break
                } this.Qff >= this.GameplaySetting.ShowMistakeTipsCount && (o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.GameplaySetting.RollBlockErrorTipKey), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(9, void 0, void 0, [o]))
        }
    }
    static Zbm() {
        var o = this.Etm.get(this.Ttm);
        if (void 0 === o) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[IsBlockMoving] IncId不存在", ["IncId", this.Ttm]);
        else
            for (const t of o.RollBlockEntities)
                if (t.IsMainController) return t.IsMoving();
        return !1
    }
    static OnRollBlockStateChange(o) {
        var t, l, e, i = o.w5n;
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockMovement] IncId未定义") : (t = MathUtils_1.MathUtils.LongToNumber(o.F4n), void 0 === (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockMovement] Entity不存在", ["EntityId", t]) : void 0 === (l = e.GetComponent(329)) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockMovement] RollBlockItemComponent不存在", ["EntityId", t]) : void 0 === e.GetComponent(0)?.GetCreatureDataId() ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockMovement] CreatureDataId不存在", ["EntityId", t]) : this.Etm.get(i)?.EntityIds.includes(t) || this.Etm.get(i)?.InitVisibleEntityIds.includes(t) ? (e = o.Y4n, l.ChangeMoveState(e), void 0 !== e?.NSm && (0, RollBlockDefind_1.isRbBlockIdleState)(e.NSm) && this.MSm && this.xtm()) : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockMovement] Entity不在EntityIds或者InitInvisibleEntityIds中", ["EntityId", t]))
    }
    static Rtm(t) {
        var o = this.Etm.get(t);
        if (void 0 === o) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[HandleGroupEntitiesCreate] IncId不存在", ["IncId", t]);
        else {
            var l = o.EntityIds;
            if (0 === l.length && Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[HandleGroupEntitiesCreate] EntityIds为空", ["IncId", t]), this.kHa.has(t)) {
                Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[HandleGroupEntitiesCreate] WaitEntityTask已存在，将强行停止", ["IncId", t]);
                const e = this.kHa.get(t);
                e?.Cancel()
            }
            const e = WaitEntityTask_1.WaitEntityTask.Create("[RollBlockController.HandleGroupEntitiesCreate]", l, o => {
                this.cb1(o, t)
            }, -1, !1, !0);
            this.kHa.set(t, e), o.InitState = "等待所有实体创建"
        }
    }
    static cb1(o, t) {
        if (this.kHa.delete(t), o) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnAllEntityCreated] 生成实体成功", ["IncId", t]);
            var o = this.Etm.get(t),
                l = o.EntityIds;
            if (o.InitState = "等待场景交互物加载完成", 0 === l.length) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllEntityCreated] EntityIds为空", ["IncId", t]);
            else
                for (const n of l) {
                    const r = ModelManager_1.ModelManager.CreatureModel.GetEntity(n)?.Entity;
                    if (void 0 === r) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllEntityCreated] Entity不存在", ["IncId", t], ["EntityId", n]);
                    else {
                        var e = r.GetComponent(212);
                        if (void 0 === e) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllEntityCreated] SceneItemActorComponent不存在", ["IncId", t], ["EntityId", n]);
                        else {
                            var i = r.GetComponent(215);
                            if (void 0 === i) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllEntityCreated] BaseTagComponent不存在", ["IncId", t], ["EntityId", n]);
                            else {
                                if (i.AddTag(1090344258), !e.GetIsSceneInteractionLoadCompleted()) {
                                    const c = this.yQ1.get(t) ?? new Map,
                                        s = (this.yQ1.set(t, c), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnAllEntityCreated] 实体IsSceneInteractionLoadCompleted is false", ["IncId", t], ["EntityId", n]), () => {
                                            EventSystem_1.EventSystem.RemoveWithTarget(r, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, s), c.delete(r), this.yQ1.set(t, c), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnAllEntityCreated] 实体IsSceneInteractionLoadCompleted is true", ["IncId", t], ["EntityId", n]), 0 === c.size && this.MQ1(t)
                                        });
                                    EventSystem_1.EventSystem.AddWithTarget(r, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, s), c.set(r, s)
                                }
                                TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(5, !0, () => {
                                    ControllerHolder_1.ControllerHolder.CreatureController?.SetEntityEnable(r, !0, "RollBlockController")
                                })
                            }
                        }
                    }
                }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllEntityCreated] 生成实体失败或者等待超时", ["IncId", t])
    }
    static MQ1(t) {
        var l = this.Etm.get(t);
        if (void 0 === l) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[OnAllSceneItemLoadCompleted] IncId不存在", ["IncId", t]);
        else {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnAllSceneItemLoadCompleted] 场景物件加载完成", ["IncId", t]);
            let o = 0;
            for (const c of l.EntityIds) {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(c)?.Entity;
                if (void 0 === e) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllSceneItemLoadCompleted] Entity不存在", ["IncId", t], ["EntityId", c]);
                else if (void 0 === e.GetComponent(215)) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllSceneItemLoadCompleted] BaseTagComponent不存在", ["IncId", t], ["EntityId", c]);
                else {
                    var i = e.GetComponent(328);
                    if (void 0 === i) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllSceneItemLoadCompleted] rbBaseComponent不存在", ["IncId", t], ["EntityId", c]);
                    else {
                        i.RegisterToGameplay(t), i instanceof RbBlockComponent_1.RbBlockComponent && o++;
                        for (const s of i.OccupiedCellIndex) {
                            var n = s.GetKey(),
                                r = l.IndexedEntityMap.get(n) ?? [];
                            r.push(i), l.IndexedEntityMap.set(n, r)
                        }
                    }
                }
            }
            l.MultiBlock = 1 < o, TimerSystem_1.TimerSystem.Delay(() => {
                this.Xff(t)
            }, 100)
        }
    }
    static Xff(o) {
        var l = this.Etm.get(o);
        if (void 0 === l) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[StartRollBlockBirthEffect] IncId不存在", ["IncId", o]);
        else {
            l.Width % 2 == 0 ? this.Yff = Vector2D_1.Vector2D.Create(l.Width / 2 - 1, l.Width / 2) : this.Yff = Vector2D_1.Vector2D.Create(Math.floor(l.Width / 2), Math.floor(l.Width / 2)), l.Height % 2 == 0 ? this.zff = Vector2D_1.Vector2D.Create(l.Height / 2 - 1, l.Height / 2) : this.zff = Vector2D_1.Vector2D.Create(Math.floor(l.Height / 2), Math.floor(l.Height / 2)), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[StartRollBlockBirthEffect] 出生表现开始", ["Width", this.Yff], ["Height", this.zff]), l.InitState = "处理出生表现", this.Jff.clear();
            for (let t = this.Yff.X; t <= this.Yff.Y; t++)
                for (let o = this.zff.X; o <= this.zff.Y; o++) {
                    var e = new SceneItemJigsawBaseComponent_1.JigsawIndex(t, o);
                    l.IndexedEntityMap.get(e.GetKey())?.forEach(o => {
                        this.Jff.add(o)
                    })
                }
            for (const n of this.Jff) {
                var t = n.Entity,
                    i = t.GetComponent(215);
                void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockBirthEffect] BaseTagComponent不存在", ["IncId", o], ["EntityId", t.Id]) : i.RemoveTag(1090344258)
            }
            this.aCf = o, this.Zff = TimerSystem_1.TimerSystem.Forever(this.egf, this.GameplaySetting.ShowBlockInterval), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[StartRollBlockBirthEffect] 出生表现开始", ["HandleId", this.Zff?.Id])
        }
    }
    static RegisterRollBlockToGameplay(o, t) {
        var l = this.Etm.get(t);
        void 0 === l ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[RegisterRollBlockToGameplay] IncId不存在", ["IncId", t]) : l.RollBlockEntities.push(o)
    }
    static RegisterVisionRollBlockToGameplay(o) {
        var t = this.Etm.get(o);
        void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[RegisterTipActorCreated] IncId不存在", ["IncId", o]) : t.HasTipActorNum++
    }
    static UnRegisterVisionRollBlockToGameplay(o) {
        var t = this.Etm.get(o);
        void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[UnRegisterVisionRollBlockToGameplay] IncId不存在", ["IncId", o]) : t.HasTipActorNum--
    }
    static GetForwardVector(o) {
        var t = this.Etm.get(o);
        if (void 0 !== t) return t.Forward;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetFowardVector] IncId不存在", ["IncId", o])
    }
    static GetRightVector(o) {
        var t = this.Etm.get(o);
        if (void 0 !== t) return t.Right;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetRightVector] IncId不存在", ["IncId", o])
    }
    static GetIsMultiBlock() {
        var o = this.Etm.get(this.Ttm);
        return void 0 === o ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetIsMultiBlock] IncId不存在", ["IncId", this.Ttm]), !1) : o.MultiBlock
    }
    static IsCurrentIncId(o) {
        return this.Ttm === o
    }
    static GetCurrentDifficulty() {
        var o = this.Etm.get(this.Ttm);
        return void 0 === o ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetCurrentDifficulty] IncId不存在", ["IncId", this.Ttm]), -1) : o.Difficulty
    }
    static GetTotalDifficulty() {
        var o = this.Etm.get(this.Ttm);
        return void 0 === o ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetTotalDifficulty] IncId不存在", ["IncId", this.Ttm]), -1) : o.TotalDifficulty
    }
    static XVf() {
        const t = this.Etm.get(this.Ttm);
        var o;
        void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[GetTotalDifficulty] IncId不存在", ["IncId", this.Ttm]) : ((o = Protocol_1.Aki.Protocol.t5f.create()).w5n = this.Ttm, t.InitState = "等待玩法准备完毕", Net_1.Net.Call(20020, o, o => {
            void 0 !== o && (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 93, "[GamePlayReadyRequest] Proto_RollBlockGamePlayReadyRequest失败", ["errorCode", o.Cvs]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 93, "[GamePlayReadyRequest] Proto_RollBlockGamePlayReadyRequest成功"), this.gFf ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "[GamePlayReadyRequest] 引导中，等待引导结束再通知完成"), t.InitState = "等待引导组完成") : (t.InitState = "全部完成", EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RollBlockAllCompleted))))
        }))
    }
    static NotifyServerShowAllBlock() {
        var o = this.Etm.get(this.Ttm)?.RollBlockEntities;
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[NotifyServerShowAllBlock] RollBlockEntities不存在", ["IncId", this.Ttm]);
        else
            for (const t of o) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t.Entity, !0, "RollBlockController")
    }
}
exports.RollBlockController = RollBlockController, (_a = RollBlockController).Etm = new Map, RollBlockController.kHa = new Map, RollBlockController.yQ1 = new Map, RollBlockController.Itm = !1, RollBlockController.Ttm = void 0, RollBlockController.ydd = !1, RollBlockController.GameplaySetting = void 0, RollBlockController.MSm = void 0, RollBlockController.ESm = new Set, RollBlockController.pct = !1, RollBlockController.Qff = 0, RollBlockController.Kff = 0, RollBlockController.gFf = !1, RollBlockController.hXf = void 0, RollBlockController.Btm = void 0, RollBlockController.Yff = Vector2D_1.Vector2D.Create(), RollBlockController.zff = Vector2D_1.Vector2D.Create(), RollBlockController.Jff = new Set, RollBlockController.Zff = void 0, RollBlockController.aCf = 0, RollBlockController.egf = () => {
    var t = _a.Etm.get(_a.aCf);
    if (void 0 === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("RollBlock", 31, "[SliceBirthEffect] IncId不存在", ["IncId", _a.aCf]), TimerSystem_1.TimerSystem.Remove(_a.Zff);
    else if (0 === _a.Yff.X && _a.Yff.Y === t.Width - 1 && 0 === _a.zff.X && _a.zff.Y === t.Height - 1) {
        TimerSystem_1.TimerSystem.Remove(_a.Zff);
        for (const i of t.EntityIds) {
            var o = ModelManager_1.ModelManager.CreatureModel.GetEntity(i)?.Entity;
            void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllSceneItemLoadCompleted] Entity不存在", ["IncId", _a.Ttm], ["EntityId", i]) : void 0 === (o = o.GetComponent(328)) ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnAllSceneItemLoadCompleted] rbBaseComponent不存在", ["IncId", _a.Ttm], ["EntityId", i]) : o.OnActualShow()
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 出生表现完成, 进行玩法准备通知"), _a.XVf()
    } else {
        _a.Jff.clear(), _a.Yff.X = Math.max(0, _a.Yff.X - 1), _a.Yff.Y = Math.min(t.Width - 1, _a.Yff.Y + 1), _a.zff.X = Math.max(0, _a.zff.X - 1), _a.zff.Y = Math.min(t.Height - 1, _a.zff.Y + 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 出生表现分帧", ["Width", _a.Yff], ["Height", _a.zff]);
        for (let o = _a.Yff.X; o <= _a.Yff.Y; o++) {
            const n = new SceneItemJigsawBaseComponent_1.JigsawIndex(o, _a.zff.X);
            t.IndexedEntityMap.get(n.GetKey())?.forEach(o => {
                _a.Jff.add(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 上边界", ["Index", n.GetKey()])
            })
        }
        for (let o = _a.Yff.X; o <= _a.Yff.Y; o++) {
            const r = new SceneItemJigsawBaseComponent_1.JigsawIndex(o, _a.zff.Y);
            t.IndexedEntityMap.get(r.GetKey())?.forEach(o => {
                _a.Jff.add(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 下边界", ["Index", r.GetKey()])
            })
        }
        for (let o = _a.zff.X + 1; o <= _a.zff.Y - 1; o++) {
            const c = new SceneItemJigsawBaseComponent_1.JigsawIndex(_a.Yff.X, o);
            t.IndexedEntityMap.get(c.GetKey())?.forEach(o => {
                _a.Jff.add(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 左边界", ["Index", c.GetKey()])
            })
        }
        for (let o = _a.zff.X + 1; o <= _a.zff.Y - 1; o++) {
            const s = new SceneItemJigsawBaseComponent_1.JigsawIndex(_a.Yff.Y, o);
            t.IndexedEntityMap.get(s.GetKey())?.forEach(o => {
                _a.Jff.add(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[SliceBirthEffect] 右边界", ["Index", s.GetKey()])
            })
        }
        for (const a of _a.Jff) {
            var l = a.Entity,
                e = l.GetComponent(215);
            void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[StartRollBlockBirthEffect] BaseTagComponent不存在", ["IncId", _a.Ttm], ["EntityId", l.Id]) : e.RemoveTag(1090344258)
        }
    }
}, RollBlockController.Ecu = (o, t, l) => {
    var e = t.CreatureDataId;
    if (void 0 === e) Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnEntityCreated] CreatureDataId不存在", ["EntityId", t.Id]);
    else
        for (var [i, n] of _a.Etm)
            if (n.EntityIds.includes(e) || n.InitVisibleEntityIds.includes(e)) {
                n = t?.Entity?.GetComponent(328);
                if (void 0 === n) return void(Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[OnEntityCreated] rbBaseComponent不存在", ["EntityId", t?.Entity?.Id]));
                Log_1.Log.CheckInfo() && Log_1.Log.Info("RollBlock", 31, "[OnEntityCreated] 实体创建, 注册到IncId", ["EntityId", t?.CreatureDataId], ["IncId", i]), n.RegisterToGameplay(i)
            }
}, RollBlockController.IJt = (o, t) => {
    _a.Etm.get(_a.Ttm) ? "GuideTutorialView" !== o && "GuideTutorialPopView" !== o || (_a.gFf = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, _a.CFf), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "滚方块玩法途中触发引导", ["viewName", o])) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, _a.IJt)
}, RollBlockController.CFf = (o, t) => {
    var l;
    "GuideTutorialView" !== o && "GuideTutorialPopView" !== o || (_a.gFf = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, _a.CFf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, _a.IJt), (l = _a.Etm.get(_a.Ttm)) && ("等待玩法准备完毕" !== l.InitState && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RollBlock", 93, "引导结束，且不处于等待玩法准备完成通知，通知完成", ["viewName", o]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RollBlockAllCompleted)), "等待引导组完成" === l.InitState) && (l.InitState = "全部完成"))
};
//# sourceMappingURL=RollBlockController.js.map