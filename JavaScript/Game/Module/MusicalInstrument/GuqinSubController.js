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
        this.xry = void 0;
        this.Bry = void 0;
        this.FHv = void 0;
        this.tzv = void 0;
        this.X9e = void 0;
        this.hjs = void 0;
        this.Zpy = !1;
        this.e0y = !1;
        this.USy = !1;
        this.xSy = !1;
        this.MSy = () =>
        {
            ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
        };
        this.OCy = () =>
        {
            this.rSy() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:弹琴实体已被换下,触发退出", ["Old";
this.X9e?.Id], ["New", ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id]), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            }))
        };
        this.oSy = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:世界模式已切换,触发退出"), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            })
        };
        this.izv = () =>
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
            e === this.X9e?.Id && t === SKILL_ID && (this.Zpy = !0; this.Gry())
        }
    }
    GetType()
    {
        return 0
    }
    BSy()
    {
        var e = ModelManager_1.ModelManager.GameModeModel;
        return e.WorldDone ? e.IsTeleport ? "传送中" : e.ChangeModeState ? "切换世界模式中" : this.e0y ? "进入已被取消" : this.rSy() ? "弹琴实体已被换下" : this.USy && !this.o0y() ? "弹琴技能已被打断" : void 0 : "世界未就绪"
    }
    kSy()
    {
        var e = this.BSy();
        return void 0 !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入中止", ["Reason", e]), !0)
    }
    async OnEnter(e)
    {
        var t = this.GetSubModel()?.GetQteData();
        if (this.kSy() || void 0 === t && this.i0y()) return !1;
        this.eUe();
        this.nSy(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Enter", BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-黑幕已打开");
        var i = await this.isr(t);
        return i || this.t0y(t), i
    }
    CancelEnter()
    {
        this.e0y = !0;
        this.QKg();
        this.Gry()
    }
    i0y()
    {
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
        if (void 0 === e || e <= 0) return !1;
        if (!ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0, !1)) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-限制条件已满足,取消进入", ["ConditionGroupId", e]);
        e = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e);
        return e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e), !0
    }
    async aSy()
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
    async hSy()
    {
        var e = await this.hKv(Protocol_1.Aki.Protocol.CWv.Proto_OpEnter);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-服务器应答", ["Success", e]), !e) return !1;
        if (this.xSy = !0; this.kSy() || this.i0y()) return !1;
        if (this.NHv(!1), !this.lSy()) return !1;
        if (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillEnd; this.bJe), !await this.HRr()) return !1;
        this.USy = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-技能已释放");
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId;
        return this.tzv = new LevelConditionRegistry_1.ConditionPassCallback(this.izv), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(e; this.tzv), !0
    }
    _Sy()
    {
        this.NHv(!1);
        var e = ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityParamById(ACTIVITYID).UiCameraId;
        return this.FHv = UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !1), !!this.lSy() && (this.VHv(), !0)
    }
    async isr(e)
    {
        var t;
        return !(this.kSy() || void 0 === e && this.i0y() || (await this.aSy(); this.kSy()) || (void 0 === e ? !await this.hSy() : !this._Sy()) || (await this.Kly(CharacterNameDefines_1.CharacterNameDefines.START_SECTION), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-已到Start段"); this.kSy()) || (0 < (t = this.Qly()) && await TimerSystem_1.TimerSystem.Wait(t * TimeUtil_1.TimeUtil.InverseMillisecond); this.kSy()) || (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(void 0 === e ? 26 : 0, "GuqinSubController.Enter", void 0, BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-黑幕已关闭"), await this.Kly(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-已到Loop段"); this.kSy()) || (t = await this.YDi(); this.kSy()) || (t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入完成"), 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-打开界面失败"), 1)))
    }
    t0y(e)
    {
        var t;
        this.uSy();
        this.xSy && (this.hKv(Protocol_1.Aki.Protocol.CWv.Proto_OpExit); this.xSy = !1), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSkillEnd; this.bJe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.bJe);
        this.QKg();
        this.Gry();
        this.HHv(), void 0 === e ? this.tzv && (t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId, LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(t; this.tzv)) : this.FHv && (this.Yly(), UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.FHv); this.FHv = void 0);
        this.NHv(!0), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(void 0 === e ? 26 : 0, "GuqinSubController.Enter", void 0, BLACK_FADE_TIME);
        this.fpy()
    }
    eUe()
    {
        InputManager_1.InputManager.RegisterLockShortcutKeyReason("MusicalInstrument.ChineseZither");
        this.ruy(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.MSy), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
    }
    fpy()
    {
        InputManager_1.InputManager.RemoveLockShortcutKeyReason("MusicalInstrument.ChineseZither");
        this.ruy(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.MSy), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag()
    }
    ruy(e)
    {
        var t = this.GetSubModel();
        t ? t.IsInputRestricted = e : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到SubModel")
    }
    nSy()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.OCy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode; this.oSy)
    }
    uSy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.OCy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode; this.oSy)
    }
    lSy()
    {
        return this.X9e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity, void 0 !== this.X9e || (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:进入-取不到弹琴实体"), !1)
    }
    cSy()
    {
        return void 0 !== this.X9e && this.X9e === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
    }
    rSy()
    {
        return void 0 !== this.X9e && this.X9e !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
    }
    async YDi()
    {
        return this.hjs = await UiManager_1.UiManager.OpenViewAsync("ChineseZitherView"), void 0 !== this.hjs
    }
    HHv()
    {
        void 0 !== this.hjs && (UiManager_1.UiManager.CloseViewById(this.hjs); this.hjs = void 0)
    }
    NHv(e)
    {
        e ? ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(10) : ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(10, [27])
    }
    async OnExit(e)
    {
        var t = this.GetSubModel()?.GetQteData();
        i = (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出开始", ["HasQte", void 0 !== t]); this.uSy(); this.Gry(); this.HHv(), void 0 === t ? (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(MusicalInstrumentDefine_1.GUQIN_ITEM_ID).RestrictConditionGroupId, LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(i; this.tzv); this.cSy() && (this.QKg(), await this.Kly(CharacterNameDefines_1.CharacterNameDefines.END_SECTION), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到End段")) : (this.cSy() && (this.jHv(), await this.Xly(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-QTE音频已结束"); this.cSy() && (this.Yly(), await this.Kly(CharacterNameDefines_1.CharacterNameDefines.END_SECTION), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到End段")); this.zly(CharacterNameDefines_1.CharacterNameDefines.END_SECTION));
        r = this.Jly();
        return void 0 !== i && (await this.Zly(i - r - BLACK_FADE_TIME), Log_1.Log.CheckInfo()) && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-已到淡出位置", ["EndTime", i], ["BlendOutTime", r]), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSkillEnd; this.bJe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd; this.bJe), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Exit", BLACK_FADE_TIME), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-黑幕已打开"), void 0 !== t && UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.FHv);
        this.NHv(!0);
        this.fpy(), void 0 === t ? (await this.hKv(Protocol_1.Aki.Protocol.CWv.Proto_OpExit), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出-服务器已应答"), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(26, "GuqinSubController.Exit", void 0, BLACK_FADE_TIME)) : (this.cSy() ? ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_InstrumentQte, "" + t.QteId) : ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "GuqinSubController.Exit", void 0, BLACK_FADE_TIME); this.GetSubModel()?.ClearQteData()), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:退出完成"), !0
    }
    async HRr()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return e?.Valid && e?.Entity ? ((e = await e.Entity.GetComponent(45)?.BeginSkillAsync(SKILL_ID) ?? !1) || Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:弹琴技能释放失败"), e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到当前实体"), !1)
    }
    o0y()
    {
        return (this.X9e?.Entity?.GetComponent(45))?.CurrentSkill?.SkillId === SKILL_ID
    }
    QKg()
    {
        var e, t;
        (this.X9e?.Entity?.GetComponent(45))?.CurrentSkill?.SkillId === SKILL_ID && ((e = this.X9e?.Entity?.GetComponent(222)) ? (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(END_GUQIN_TAG_NAME), e.HasTag(t) || e.AddTag(t)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到Tag组件"))
    }
    async Xly()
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
    VHv()
    {
        var e;
        t = ConfigManager_1.ConfigManager.GuQinActivityConfig?.GetGuQinActivityParamById(ACTIVITYID);
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[0], (e = this.X9e?.Entity?.GetComponent(192)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.START_SECTION
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    async Kly(i)
    {
        if (!this.Zpy && this.cSy())
        {
            var e = this.X9e?.Entity?.GetComponent(192);
            if (e)
            {
                this.Gry();
                var r = new CustomPromise_1.CustomPromise;
                this.xry = r;
                const n = e.MainAnimInstance;
                let t = !1;
                this.Bry = TimerSystem_1.TimerSystem.Forever(() =>
                {
                    var e = n?.GetCurrentActiveMontage();
                    e && n ? (t = !0, n.Montage_GetCurrentSection(e).op_Equality(i) && this.Gry()) : t && this.Gry()
                }, TimerSystem_1.MIN_TIME), await r.Promise
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
        }
    }
    Gry()
    {
        this.Bry?.Valid() && this.Bry.Remove();
        this.Bry = void 0;
        this.xry?.SetResult(void 0);
        this.xry = void 0
    }
    zly(t)
    {
        if (this.cSy())
        {
            var i = (this.X9e?.Entity?.GetComponent(192))?.MainAnimInstance?.GetCurrentActiveMontage();
            if (i)
            {
                var r = i.CompositeSections;
                n = r.Num();
                for (let e = 0; e < n; e++)
                    if (r.Get(e).SectionName.op_Equality(t)) return e + 1 < n ? r.Get(e + 1).SegmentBeginTime : i.SequenceLength
            }
        }
    }
    async Zly(i)
    {
        if (!(i <= 0) && !this.Zpy && this.cSy())
        {
            var e = this.X9e?.Entity?.GetComponent(192);
            if (e)
            {
                this.Gry();
                var r = new CustomPromise_1.CustomPromise;
                this.xry = r;
                const n = e.MainAnimInstance;
                let t = !1;
                this.Bry = TimerSystem_1.TimerSystem.Forever(() =>
                {
                    var e = n?.GetCurrentActiveMontage();
                    e && n ? (t = !0, n.Montage_GetPosition(e) >= i && this.Gry()) : t && this.Gry()
                }, TimerSystem_1.MIN_TIME), await r.Promise
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
        }
    }
    Qly()
    {
        return this.cSy() ? ((this.X9e?.Entity?.GetComponent(192))?.MainAnimInstance?.GetCurrentActiveMontage())?.BlendIn?.BlendTime ?? 0 : 0
    }
    jHv()
    {
        var e;
        t = ConfigManager_1.ConfigManager.GuQinActivityConfig?.GetGuQinActivityParamById(ACTIVITYID);
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[1], (e = this.X9e?.Entity?.GetComponent(192)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    Yly()
    {
        var e = this.X9e?.Entity?.GetComponent(192);
        e ? e.MontageManager.StopMontage(
        {
            Method: 5
        }) : Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
    }
    Jly()
    {
        return this.cSy() ? ((this.X9e?.Entity?.GetComponent(192))?.MainAnimInstance?.GetCurrentActiveMontage())?.BlendOut?.BlendTime ?? 0 : 0
    }
    async hKv(e)
    {
        var t = Protocol_1.Aki.Protocol.cWv.create();
        e = (t.Y4n = e, await Net_1.Net.CallAsync(26268, t));
        return !!e && !(ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(
        {
            Q4n: e.G9n
        }, 17962) || !1 === await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise.catch(() => !1) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "古琴玩法:等待编队期间场景或模式已切换"), 1))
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
