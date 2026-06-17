"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubLevelVisibleAssistant = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ControllerAssistantBase_1 = require("../../../Module/GeneralLogicTree/ControllerAssistant/ControllerAssistantBase"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem");
class SubLevelVisibleAssistant extends ControllerAssistantBase_1.ControllerAssistantBase {
    constructor() {
        super(...arguments), this.lW_ = void 0, this.cW_ = 0, this.xe = 0, this._Dt = 0, this.nx = void 0
    }
    OnDestroy() {
        this.gW_()
    }
    async SetSubLevelVisible(e) {
        return this.by1(e)
    }
    async by1(e) {
        return this.xe = e.ActionId, this._Dt = e.GroupId, this.nx = e.Context, this.qSr(), this.wsm(e
                .ActionParams), await this.dW_(e.ActionParams), this.Lsm(e.ActionParams), this.gW_(), this.xe =
            0, this._Dt = 0, !(this.nx = void 0)
    }
    qSr() {
        this.lW_ = new CustomPromise_1.CustomPromise
    }
    gW_() {
        this.lW_ = void 0
    }
    wsm(e) {
        e = e.TransitionOption;
        let t = !1;
        t = e?.Type !== IAction_1.EEnableSubLevelTransitionType.SceneCapture || !e.IsAllowInput, ModelManager_1
            .ModelManager.SubLevelModel.SetSubLevelSwitching(t), ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag()
    }
    Lsm(e) {
        ModelManager_1.ModelManager.SubLevelModel.UnsetSubLevelSwitching(), ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag()
    }
    async dW_(i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
            "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 开始", ["ActionId", this
            .xe], ["GroupId", this._Dt]);
        var s, l = i.TransitionOption;
        if (l) {
            const o = new CustomPromise_1.CustomPromise,
                r = UE.KuroCaptureEventManager.Get();
            let e = !1;
            const n = () => {
                o.SetResult(), r && r.OnSceneColorCaptured.Remove(n)
            };
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 开始执行转换表现", [
                    "ActionId", this.xe
                ], ["GroupId", this._Dt]), l.SceneCaptureEffect && !StringUtils_1.StringUtils.IsBlank(l
                .SceneCaptureEffect) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 开始播放SceneCaptureEffect(场景特效)",
                    ["Path", l.SceneCaptureEffect], ["ActionId", this.xe], ["GroupId", this._Dt]), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.KuroCaptureSceneColor.Release"), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.KuroCaptureSceneColor.ImmediateCapture 5"), r ? (r
                    .OnSceneColorCaptured.Add(n), e = !0) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelEvent", 18, "获取 KuroCaptureEventManager 失败！"), this.cW_ = EffectSystem_1
                .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Global_1.Global.BaseCharacter
                    ?.D_GetTransform(), l.SceneCaptureEffect, "[LevelEventSetSubLevelsVisible]", void 0, 3,
                    void 0, e => {
                        this.lW_.SetResult(e)
                    }), EffectSystem_1.EffectSystem.GetEffectActor(this.cW_)
                ?.K2_AttachToActor(Global_1.Global.BaseCharacter, void 0, 2, 2, 2, !1), 5 !== (s =
                    await this.lW_.Promise) && Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 加载SceneCaptureEffect错误",
                    ["loadResult", s], ["Path", l.SceneCaptureEffect], ["ActionId", this.xe], ["GroupId",
                        this._Dt
                    ]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible SceneCaptureEffect播放成功",
                ["Path", l.SceneCaptureEffect], ["ActionId", this.xe], ["GroupId", this._Dt]);
            let t = void 0;
            l.ScreenEffectLoop && !StringUtils_1.StringUtils.IsBlank(l.ScreenEffectLoop) && (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                        "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 准备开始播放ScreenEffectLoop(屏幕特效)",
                        ["Path", l.ScreenEffectLoop], ["ActionId", this.xe], ["GroupId", this._Dt]), t =
                    await this.mW_(l.ScreenEffectLoop), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelEvent",
                    18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible ScreenEffectLoop已经打开",
                    ["Path", l.ScreenEffectLoop], ["ActionId", this.xe], ["GroupId", this._Dt]), e ||
                TimerSystem_1.GameplayTimerSystem.Next(() => {
                    o.SetResult()
                }), await o.Promise, l.DelayTime && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 39,
                        "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 等待指定时间后(再处理子关卡): 开始",
                        ["ActionId", this.xe], ["GroupId", this._Dt], ["DelayTime", l.DelayTime]), (s = l
                        .DelayTime * CommonDefine_1.MILLIONSECOND_PER_SECOND) >= TimerSystem_1.MIN_TIME && s <=
                    TimerSystem_1.MAX_TIME ? await TimerSystem_1.GameplayTimerSystem.Wait(s) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("LevelEvent", 39,
                        "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 等待指定时间配置过长或过短，跳过等待",
                        ["ActionId", this.xe], ["GroupId", this._Dt], ["DelayTime", l.DelayTime]), Log_1.Log
                    .CheckDebug()) && Log_1.Log.Debug("LevelEvent", 39,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 等待指定时间(再处理子关卡): 完成", [
                        "ActionId", this.xe
                    ], ["GroupId", this._Dt], ["DelayTime", l.DelayTime]), await this.fW_(i), l.ScreenEffect &&
                !StringUtils_1.StringUtils.IsBlank(l.ScreenEffect) && (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("LevelEvent", 18,
                        "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 生成ScreenEffect(屏幕特效)",
                        ["Path", l.ScreenEffect], ["ActionId", this.xe], ["GroupId", this._Dt]), await this.mW_(
                        l.ScreenEffect), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 生成ScreenEffect结束", [
                        "Path", l.ScreenEffect
                    ], ["ActionId", this.xe], ["GroupId", this._Dt]), t?.IsValid() && (ScreenEffectSystem_1
                    .ScreenEffectSystem.GetInstance()
                    .EndScreenEffect(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 关闭ScreenEffectLoop", [
                        "Path", l.ScreenEffectLoop
                    ], ["ActionId", this.xe], ["GroupId", this._Dt]), EffectSystem_1.EffectSystem.IsValid(this
                    .cW_) && (EffectSystem_1.EffectSystem.StopEffectById(this.cW_,
                        "[SubLevelVisibleAssistant.StopScreenCaptureEffect]", !1), this.cW_ = 0, Log_1.Log
                    .CheckDebug()) && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 关闭ScreenCaptureEffect",
                    ["Path", l.SceneCaptureEffect], ["ActionId", this.xe], ["GroupId", this._Dt])
        } else await this.fW_(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
            "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible 切换流程结束", ["ActionId", this
                .xe
            ], ["GroupId", this._Dt])
    }
    async fW_(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
            "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible SetVisibleImp开始", [
                "ActionId", this.xe
            ], ["GroupId", this._Dt]);
        var t = new Array;
        if (e.EnableLevels)
            for (const i of e.EnableLevels) t.push(this.FCc(i));
        if (e.DisableLevels)
            for (const s of e.DisableLevels) t.push(this.NCc(s));
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelEnvChange, 4), this.fj1(e.EnableLevels, e
                .DisableLevels), await Promise.all(t), Global_1.Global.BaseCharacter?.CharacterActorComponent
            ?.RefreshCurrentFloor(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant:StartSetSubLevelsVisible SetVisibleImp结束")
    }
    async FCc(e) {
        var t, i;
        this.ve1(e, "enable") || ((i = (t = ModelManager_1.ModelManager.SubLevelModel)
                .GetPreloadOrLoadedSubLevel(e))
            ?.Level ? (await i.SetLevelVisible(!0, "LevelEventSetSubLevelsVisible.EnableLevel"), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:EnableLevel", ["levelPath", e], [
                        "ActionId", this.xe
                    ], ["GroupId", this._Dt]), t.MovePreloadSubLevelToSubLevel(e)) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant 想要enable的子关卡没有预加载,强制执行加载后显示", [
                        "subLevelPath", e
                    ], ["ActionId", this.xe], ["GroupId", this._Dt]), await ControllerHolder_1
                .ControllerHolder.SubLevelController.LoadSubLevel(e, !0), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant 想要enable的子关卡没有预加载,强制加载显示完毕", [
                        "subLevelPath", e
                    ], ["ActionId", this.xe], ["GroupId", this._Dt])))
    }
    async NCc(e) {
        var t;
        this.ve1(e, "disable") || ((t = ModelManager_1.ModelManager.SubLevelModel.GetPreloadOrLoadedSubLevel(
            e)) && t.Level ? (await t.SetLevelVisible(!1, "LevelEventSetSubLevelsVisible.DisableLevel"),
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                    "SubLevelController.SubLevelVisibleAssistant:DisableLevel", ["levelPath", e], [
                        "ActionId", this.xe
                    ], ["GroupId", this._Dt])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant 想要Disable的子关卡没有加载", ["subLevelPath", e], [
                    "ActionId", this.xe
                ], ["GroupId", this._Dt]))
    }
    async mW_(e) {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.EffectScreenPlayData_C, e => {
            t.SetResult(e)
        });
        var i = await t.Promise;
        return i.IsValid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant:PlayScreenEffect 生成ScreenEffect", ["Path", e],
                ["ActionId", this.xe], ["GroupId", this._Dt]), ScreenEffectSystem_1.ScreenEffectSystem
            .GetInstance()
            .PlayScreenEffect(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
            "SubLevelController.SubLevelVisibleAssistant 屏幕特效资源无效", ["Path", e], ["ActionId", this.xe], [
                "GroupId", this._Dt
            ]), i
    }
    ve1(e, t) {
        if (!StringUtils_1.StringUtils.IsBlank(e)) return !1;
        let i = "";
        if (this.nx) switch (this.nx.Type) {
            case 1:
                var s = EntitySystem_1.EntitySystem.Get(this.nx.EntityId)
                    ?.GetComponent(0);
                i = (s?.GetPbDataId() ?? 0)
                    .toString();
                break;
            case 6:
                i = this.nx.TreeConfigId + "_" + this.nx.NodeId
        }
        t = `想要${t}的子关卡路径为空,配置来源：` + i;
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByText(t), Log_1.Log
            .CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "SubLevelController.SubLevelVisibleAssistant 想要disable的子关卡路径为空", ["subLevelPath", e], ["source",
                    i
                ]), !0
    }
    fj1(e, t) {
        e = Protocol_1.Aki.Protocol.N$_.create({
            $$_: e,
            j$_: t
        });
        Net_1.Net.Call(23994, e, e => {})
    }
}
exports.SubLevelVisibleAssistant = SubLevelVisibleAssistant;
//# sourceMappingURL=SubLevelVisibleAssistant.js.map
