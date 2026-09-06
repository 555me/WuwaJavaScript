"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuqinSubController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
InputEnums_1 = require("../../Input/InputEnums");
LevelConditionRegistry_1 = require("../../LevelGamePlay/LevelConditions/LevelConditionRegistry");
LevelGeneralCommons_1 = require("../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines");
InputManager_1 = require("../../Ui/Input/InputManager");
UiManager_1 = require("../../Ui/UiManager");
UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager");
MusicalInstrumentDefine_1 = require("./MusicalInstrumentDefine");
MusicalInstrumentSubController_1 = require("./MusicalInstrumentSubController");
SKILL_ID = 800030;
ACTIVITYID = 111400001;
END_GUQIN_TAG_NAME = "系统.活动.弹琴玩法.结束弹琴";
BLACK_FADE_TIME = .5;
class GuqinSubController extends MusicalInstrumentSubController_1.MusicalInstrumentSubController
{
    constructor()
    {
        super(...arguments);
        this.Lwy = void 0;
        this.bwy = void 0;
        this.jsy = void 0;
        this.gpy = void 0;
        this.X9e = void 0;
        this.hjs = void 0;
        this.tiS = !1;
        this.iiS = !1;
        this.ufS = !1;
        this.cfS = !1;
        this.bdS = () =>
        {
            ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
        };
        this.zKy = () =>
        {
            this.mcS() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:弹琴实体已被换下,触发退出", ["Old";
this.X9e?.Id], ["New", ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id]), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            }))
        };
        this.gcS = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:世界模式已切换,触发退出"), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            })
        };
        this.fpy = () =>
        {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
            void 0 !== e && 0 < e && (e = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            })
        };
        this.bpr = () =>
        {
            ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            })
        };
        this.Jze = e =>
        {
            e === this.X9e?.Id && (this.X9e = void 0, ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            }))
        };
        this.bJe = (e, t) =>
        {
            e === this.X9e?.Id && t === SKILL_ID && (this.tiS = !0; this.Dwy())
        }
    }
    GetType()
    {
        return 0
    }
    dfS()
    {
        var e = ModelManager_1.ModelManager.GameModeModel;
        return e.WorldDone ? e.IsTeleport ? "传送中" : e.ChangeModeState ? "切换世界模式中" : this.iiS ? "进入已被取消" : this.mcS() ? "弹琴实体已被换下" : this.ufS && !this.siS() ? "弹琴技能已被打断" : void 0 : "世界未就绪"
    }
    mfS()
    {
        var e = this.dfS();
        return void 0 !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入中止", ["Reason", e]), !0)
    }
    async OnEnter(e)
    {
        var t = this.GetSubModel()?.GetQteData();
        if (this.mfS() || void 0 === t && this.oiS()) return !1;
        this.eUe();
        this.fcS(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Enter", BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-黑幕已打开");
        var i = await this.isr(t);
        return i || this.riS(t), i
    }
    CancelEnter()
    {
        this.iiS = !0;
        this.QKg();
        this.Dwy()
    }
    oiS()
    {
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
        if (void 0 === e || e <= 0) return !1;
        if (!ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0, !1)) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-限制条件已满足,取消进入", ["ConditionGroupId", e]);
        e = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e);
        return e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e), !0
    }
    async pcS()
    {
        if (!UiManager_1.UiManager.IsViewOpen("BattleView"))
        {
            const e = new CustomPromise_1.CustomPromise;
            UiManager_1.UiManager.ResetToBattleView(() =>
            {
                e.SetResult()
            }), await e.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-BattleView已重置")
        }
    }
    async vcS()
    {
        var e = await this.Omy(Protocol_1.Aki.Protocol.Tdy.Proto_OpEnter);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-服务器应答", ["Success", e]), !e) return !1;
        if (this.cfS = !0; this.mfS() || this.oiS()) return !1;
        if (this.$sy(!1), !this.ycS()) return !1;
        if (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillEnd; this.bJe), !await this.HRr()) return !1;
        this.ufS = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-技能已释放");
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
        return this.gpy = new LevelConditionRegistry_1.ConditionPassCallback(this.fpy), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(e; this.gpy), !0
    }
    ScS()
    {
        this.$sy(!1);
        var e = ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityParamById(ACTIVITYID).UiCameraId;
        return this.jsy = UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !1), !!this.ycS() && (this.Wsy(), !0)
    }
    async isr(e)
    {
        var t;
        return !(this.mfS() || void 0 === e && this.oiS() || (await this.pcS(); this.mfS()) || (void 0 === e ? !await this.vcS() : !this.ScS()) || (await this.I2y(CharacterNameDefines_1.CharacterNameDefines.START_SECTION), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-已到Start段"); this.mfS()) || (0 < (t = this.T2y()) && await TimerSystem_1.TimerSystem.Wait(t * TimeUtil_1.TimeUtil.InverseMillisecond); this.mfS()) || (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(void 0 === e ? 26 : 0, "GuqinSubController.Enter", void 0, BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-黑幕已关闭"), await this.I2y(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-已到Loop段"); this.mfS()) || (t = await this.YDi(); this.mfS()) || (t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入完成"), 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-打开界面失败"), 1)))
    }
    riS(e)
    {
        var t;
        this.McS();
        this.cfS && (this.Omy(Protocol_1.Aki.Protocol.Tdy.Proto_OpExit); this.cfS = !1), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSkillEnd; this.bJe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.bJe);
        this.QKg();
        this.Dwy();
        this.Ksy(), void 0 === e ? this.gpy && (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId, LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(t; this.gpy)) : this.jsy && (this.w2y(), UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.jsy); this.jsy = void 0);
        this.$sy(!0), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(void 0 === e ? 26 : 0, "GuqinSubController.Enter", void 0, BLACK_FADE_TIME);
        this.eZy()
    }
    eUe()
    {
        InputManager_1.InputManager.RegisterLockShortcutKeyReason("MusicalInstrument.ChineseZither");
        this.Uqy(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.bdS), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
    }
    eZy()
    {
        InputManager_1.InputManager.RemoveLockShortcutKeyReason("MusicalInstrument.ChineseZither");
        this.Uqy(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.bdS), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
    }
    Uqy(e)
    {
        var t = this.GetSubModel();
        t ? t.IsInputRestricted = e : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到SubModel")
    }
    fcS()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.zKy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode; this.gcS)
    }
    McS()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.zKy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode; this.gcS)
    }
    ycS()
    {
        return this.X9e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity, void 0 !== this.X9e || (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-取不到弹琴实体"), !1)
    }
    EcS()
    {
        return void 0 !== this.X9e && this.X9e === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
    }
    mcS()
    {
        return void 0 !== this.X9e && this.X9e !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
    }
    async YDi()
    {
        return this.hjs = await UiManager_1.UiManager.OpenViewAsync("ChineseZitherView"), void 0 !== this.hjs
    }
    Ksy()
    {
        void 0 !== this.hjs && (UiManager_1.UiManager.CloseViewById(this.hjs); this.hjs = void 0)
    }
    $sy(e)
    {
        e ? ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(10) : ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(10, [27])
    }
    async OnExit(e)
    {
        var t = this.GetSubModel()?.GetQteData();
        i = (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出开始", ["HasQte", void 0 !== t]); this.McS(); this.Dwy(); this.Ksy(), void 0 === t ? (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId, LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(i; this.gpy); this.EcS() && (this.QKg(), await this.I2y(CharacterNameDefines_1.CharacterNameDefines.END_SECTION), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到End段")) : (this.EcS() && (this.Qsy(), await this.R2y(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-QTE音频已结束"); this.EcS() && (this.w2y(), await this.I2y(CharacterNameDefines_1.CharacterNameDefines.END_SECTION), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到End段")); this.L2y(CharacterNameDefines_1.CharacterNameDefines.END_SECTION));
        r = this.b2y();
        return void 0 !== i && (await this.P2y(i - r - BLACK_FADE_TIME), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到淡出位置", ["EndTime", i], ["BlendOutTime", r]), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSkillEnd; this.bJe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.bJe), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Exit", BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-黑幕已打开"), void 0 !== t && UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.jsy);
        this.$sy(!0);
        this.eZy(), void 0 === t ? (await this.Omy(Protocol_1.Aki.Protocol.Tdy.Proto_OpExit), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-服务器已应答"), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(26, "GuqinSubController.Exit", void 0, BLACK_FADE_TIME)) : (this.EcS() ? ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_InstrumentQte, "" + t.QteId) : ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "GuqinSubController.Exit", void 0, BLACK_FADE_TIME); this.GetSubModel()?.ClearQteData()), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出完成"), !0
    }
    async HRr()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return e?.Valid && e?.Entity ? ((e = await e.Entity.GetComponent(45)?.BeginSkillAsync(SKILL_ID) ?? !1) || Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:弹琴技能释放失败"), e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到当前实体"), !1)
    }
    siS()
    {
        return (this.X9e?.Entity?.GetComponent(45))?.CurrentSkill?.SkillId === SKILL_ID
    }
    QKg()
    {
        var e, t;
        (this.X9e?.Entity?.GetComponent(45))?.CurrentSkill?.SkillId === SKILL_ID && ((e = this.X9e?.Entity?.GetComponent(225)) ? (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(END_GUQIN_TAG_NAME), e.HasTag(t) || e.AddTag(t)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到Tag组件"))
    }
    async R2y()
    {
        var e = this.GetSubModel()?.GetQteData()?.AudioEvent;
        if (e)
        {
            const i = new CustomPromise_1.CustomPromise;
            AudioSystem_1.AudioSystem.PostEvent(e, void 0,
            {
                CallbackMask: 1,
                CallbackHandler: (e, t) =>
                {
                    0 === e && i.SetResult()
                }
            }), await i.Promise
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到QTE音频事件")
    }
    OnQteCompleted()
    {
        ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
        {
            Type: this.GetType()
        })
    }
    Wsy()
    {
        var e;
        t = ConfigManager_1.ConfigManager.GuQinActivityConfig?.GetGuQinActivityParamById(ACTIVITYID);
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[0], (e = this.X9e?.Entity?.GetComponent(195)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.START_SECTION
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    async I2y(i)
    {
        if (!this.tiS && this.EcS())
        {
            var e = this.X9e?.Entity?.GetComponent(195);
            if (e)
            {
                this.Dwy();
                var r = new CustomPromise_1.CustomPromise;
                this.Lwy = r;
                const n = e.MainAnimInstance;
                let t = !1;
                this.bwy = TimerSystem_1.TimerSystem.Forever(() =>
                {
                    var e = n?.GetCurrentActiveMontage();
                    e && n ? (t = !0, n.Montage_GetCurrentSection(e).op_Equality(i) && this.Dwy()) : t && this.Dwy()
                }, TimerSystem_1.MIN_TIME), await r.Promise
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
        }
    }
    Dwy()
    {
        this.bwy?.Valid() && this.bwy.Remove();
        this.bwy = void 0;
        this.Lwy?.SetResult(void 0);
        this.Lwy = void 0
    }
    L2y(t)
    {
        if (this.EcS())
        {
            var i = (this.X9e?.Entity?.GetComponent(195))?.MainAnimInstance?.GetCurrentActiveMontage();
            if (i)
            {
                var r = i.CompositeSections;
                n = r.Num();
                for (let e = 0; e < n; e++)
                    if (r.Get(e).SectionName.op_Equality(t)) return e + 1 < n ? r.Get(e + 1).SegmentBeginTime : i.SequenceLength
            }
        }
    }
    async P2y(i)
    {
        if (!(i <= 0) && !this.tiS && this.EcS())
        {
            var e = this.X9e?.Entity?.GetComponent(195);
            if (e)
            {
                this.Dwy();
                var r = new CustomPromise_1.CustomPromise;
                this.Lwy = r;
                const n = e.MainAnimInstance;
                let t = !1;
                this.bwy = TimerSystem_1.TimerSystem.Forever(() =>
                {
                    var e = n?.GetCurrentActiveMontage();
                    e && n ? (t = !0, n.Montage_GetPosition(e) >= i && this.Dwy()) : t && this.Dwy()
                }, TimerSystem_1.MIN_TIME), await r.Promise
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
        }
    }
    T2y()
    {
        return this.EcS() ? ((this.X9e?.Entity?.GetComponent(195))?.MainAnimInstance?.GetCurrentActiveMontage())?.BlendIn?.BlendTime ?? 0 : 0
    }
    Qsy()
    {
        var e;
        t = ConfigManager_1.ConfigManager.GuQinActivityConfig?.GetGuQinActivityParamById(ACTIVITYID);
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[1], (e = this.X9e?.Entity?.GetComponent(195)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    w2y()
    {
        var e = this.X9e?.Entity?.GetComponent(195);
        e ? e.MontageManager.StopMontage(
        {
            Method: 5
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
    }
    b2y()
    {
        return this.EcS() ? ((this.X9e?.Entity?.GetComponent(195))?.MainAnimInstance?.GetCurrentActiveMontage())?.BlendOut?.BlendTime ?? 0 : 0
    }
    async Omy(e)
    {
        var t = Protocol_1.Aki.Protocol.ydy.create();
        e = (t.Y4n = e, await Net_1.Net.CallAsync(17270, t));
        return !!e && !(ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(
        {
            Q4n: e.G9n
        }, 16415) || !1 === await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise.catch(() => !1) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:等待编队期间场景或模式已切换"), 1))
    }
    GetView()
    {
        if (void 0 !== this.hjs) return UiManager_1.UiManager.GetView(this.hjs)
    }
    OnGamepadCameraZoom(e, t)
    {
        var i;
        Info_1.Info.IsInGamepad() && void 0 === this.GetSubModel()?.GetQteData() && !UiManager_1.UiManager.IsViewOpen("HelpView") && (i = this.X9e?.Entity?.GetComponent(70)) && (t = 80 * t, i.HandleInputAxis(InputEnums_1.EInputAxis.Zoom, t))
    }
}
exports.GuqinSubController = GuqinSubController;
//# sourceMappingURL=GuqinSubController.js.map
