"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuqinSubController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
LevelConditionRegistry_1 = require("../../LevelGamePlay/LevelConditions/LevelConditionRegistry");
LevelEventLockInputState_1 = require("../../LevelGamePlay/LevelEventLockInputState");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines");
InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine");
UiManager_1 = require("../../Ui/UiManager");
UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager");
GuqinView_1 = require("./GuqinView");
MusicalInstrumentSubController_1 = require("./MusicalInstrumentSubController");
SKILL_ID = 800030;
ACTIVITYID = 111400001;
GUQIN_ITEM_ID = 80700051;
END_GUQIN_TAG_NAME = "系统.活动.弹琴玩法.结束弹琴";
class GuqinSubController extends MusicalInstrumentSubController_1.MusicalInstrumentSubController
{
    constructor()
    {
        super(...arguments);
        this.Uty = void 0;
        this.Dty = void 0;
        this.FHv = void 0;
        this.Yzt = void 0;
        this.tzv = void 0;
        this.izv = () =>
        {
            ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Exit(
            {
                Type: this.GetType()
            })
        }
    }
    GetType()
    {
        return 0
    }
    async OnEnter(e)
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!t?.Valid || !t?.Entity) return Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到当前实体"), !1;
        t = this.GetSubModel()?.GetQteData();
        if (await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Enter"), !UiManager_1.UiManager.IsViewOpen("BattleView"))
        {
            const i = new CustomPromise_1.CustomPromise;
            UiManager_1.UiManager.ResetToBattleView(() =>
            {
                i.SetResult()
            }), await i.Promise
        }
        if (void 0 === t)
        {
            if (!await this.hKv(Protocol_1.Aki.Protocol.CWv.Proto_OpEnter)) return ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(26, "GuqinSubController.Enter"), !1;
            this.tzv = new LevelConditionRegistry_1.ConditionPassCallback(this.izv);
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(GUQIN_ITEM_ID).RestrictConditionGroupId;
            LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(t; this.tzv), await this.HRr(SKILL_ID), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(26, "GuqinSubController.Enter")
        }
        else
        {
            t = ConfigManager_1.ConfigManager.GuQinActivityConfig.GetGuQinActivityParamById(ACTIVITYID).UiCameraId;
            this.FHv = UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(t, !1), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "GuqinSubController.Enter");
            this.VHv()
        }
        return LevelEventLockInputState_1.LevelEventLockInputState.Lock([InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag, InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag]), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        this.NHv(!1), await this.xty(), await this.YDi(), !0
    }
    async YDi()
    {
        var e = UiManager_1.UiManager.GetViewByName("BattleView");
        this.Yzt = new GuqinView_1.GuqinView, await this.Yzt.CreateThenShowByResourceIdAsync("UiView_GuqinPlayView", e?.GetRootItem()), e?.AddChild(this.Yzt)
    }
    HHv()
    {
        this.Yzt?.Destroy();
        this.Yzt = void 0
    }
    NHv(e)
    {
        e ? ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.ShowBattleView(10) : ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.HideBattleView(10, [27])
    }
    async OnExit(e)
    {
        this.Bty();
        this.HHv();
        var t = this.GetSubModel()?.GetQteData();
        if (void 0 === t ? (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(GUQIN_ITEM_ID).RestrictConditionGroupId, LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(i; this.tzv); this.kty()) : (this.jHv(); this.$Hv()), await this.Gty(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(void 0 === t ? 26 : 0, 3, "GuqinSubController.Exit"), void 0 !== t && UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.FHv); this.NHv(!0), LevelEventLockInputState_1.LevelEventLockInputState.Unlock(), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), void 0 === t)
        {
            var i = await this.hKv(Protocol_1.Aki.Protocol.CWv.Proto_OpExit);
            if (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(26, "GuqinSubController.Exit"), !i) return !1
        }
        else ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_InstrumentQte, "" + t.QteId);
        this.GetSubModel()?.ClearQteData();
        return !0
    }
    async HRr(e)
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        t?.Valid && t?.Entity ? await t.Entity.GetComponent(45)?.BeginSkillAsync(e) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到当前实体")
    }
    kty()
    {
        var e;
        t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        t?.Valid && t?.Entity ? (t = t.Entity.GetComponent(222)) ? (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(END_GUQIN_TAG_NAME), t.HasTag(e) || t.AddTag(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到Tag组件") : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到当前实体")
    }
    $Hv()
    {
        var e = this.GetSubModel()?.GetQteData()?.AudioEvent;
        e ? AudioSystem_1.AudioSystem.PostEvent(e, void 0,
        {
            CallbackMask: 1,
            CallbackHandler: (e, t) =>
            {
                0 === e && this.WHv()
            }
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到QTE音频事件")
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
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[0], (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(192)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.START_SECTION
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    async xty()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(192);
        if (e)
        {
            this.Bty();
            var i = new CustomPromise_1.CustomPromise;
            this.Uty = i;
            const r = e.MainAnimInstance;
            let t = !1;
            this.Dty = TimerSystem_1.TimerSystem.Forever(() =>
            {
                var e = r?.GetCurrentActiveMontage();
                e && r ? (t = !0, r.Montage_GetCurrentSection(e).op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION) && this.Bty()) : t && this.Bty()
            }, TimerSystem_1.MIN_TIME), await i.Promise
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
    }
    Bty()
    {
        this.Dty?.Valid() && this.Dty.Remove();
        this.Dty = void 0;
        this.Uty?.SetResult(void 0);
        this.Uty = void 0
    }
    async Gty()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(192);
        if (e)
        {
            this.Bty();
            const t = e.MainAnimInstance;
            t?.GetCurrentActiveMontage() && (e = new CustomPromise_1.CustomPromise; this.Uty = e; this.Dty = TimerSystem_1.TimerSystem.Forever(() =>
            {
                t?.GetCurrentActiveMontage() || this.Bty()
            }, TimerSystem_1.MIN_TIME), await e.Promise)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
    }
    jHv()
    {
        var e;
        t = ConfigManager_1.ConfigManager.GuQinActivityConfig?.GetGuQinActivityParamById(ACTIVITYID);
        t ? (t = (1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.MaleMontagePaths : t.FemaleMontagePaths)[1], (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(192)) ? e.MontageManager.PlayMontage(
        {
            MontagePath: t,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到活动配置", ["ActivityId", ACTIVITYID])
    }
    WHv()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(192);
        e ? e.MontageManager.StopMontage(
        {
            Method: 5
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到动画组件")
    }
    async hKv(e)
    {
        var t = Protocol_1.Aki.Protocol.cWv.create();
        e = (t.Y4n = e, await Net_1.Net.CallAsync(26268, t));
        return !!e && !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(
        {
            Q4n: e.G9n
        }, 17962) && (await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, !0)
    }
    GetView()
    {
        return this.Yzt
    }
}
exports.GuqinSubController = GuqinSubController;
//# sourceMappingURL=GuqinSubController.js.map
