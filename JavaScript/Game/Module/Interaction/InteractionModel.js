"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionModel = exports.COLOR_SUFFIX = exports.COLOR_PREFIX = exports.LOCK_TEXTURE_PREFIX = exports.LOCK_TEXTURE = exports.UNLOCK_TEXTURE = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
SceneItemCaptureComponent_1 = require("../../../Game/NewWorld/SceneItem/SceneItemCaptureComponent");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../Common/PublicUtil");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
InteractConfirmController_1 = require("./SecondConfirm/InteractConfirmController");
TsInteractionUtils_1 = require("./TsInteractionUtils");
DEFAULT_CD = .5;
exports.UNLOCK_TEXTURE = "/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionIcon11.T_InteractionIcon11";
exports.LOCK_TEXTURE = "/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionIcon12.T_InteractionIcon12";
exports.LOCK_TEXTURE_PREFIX = "<texture=/Game/Aki/UI/UIResources/Common/Image/InteractionIcon/T_InteractionIcon12.T_InteractionIcon12,0.4687/>";
exports.COLOR_PREFIX = "<color=#e2524c>";
exports.COLOR_SUFFIX = "</color>";
class SameTipInteract
{
    constructor()
    {
        this.EntityId = 0;
        this.CurrentDistance = 0
    }
}
class InteractionModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Uid = 9999;
        this.E_i = void 0;
        this.S_i = !1;
        this.y_i = void 0;
        this.I_i = void 0;
        this.T_i = 0;
        this.L_i = !1;
        this.D_i = new Array;
        this.R_i = new Array;
        this.U_i = new Map;
        this.A_i = 0;
        this.P_i = 0;
        this.IsInteractionTurning = !1;
        this.LockInteractionEntity = void 0;
        this.InteractingEntity = void 0;
        this.IsTriggerMobileGuide = !1;
        this.IsTriggerDesktopGuide = !1;
        this.AutoLongPressTime = 0;
        this.ActiveInteractGuideCount = 0;
        this.ShowLongPressTime = 0;
        this.AutoInteractionGuideCount = 0;
        this.AutoInteractionGuideAppearCount = 0;
        this.x_i = 0;
        this.Oe0 = [];
        this.Fe0 = 0
    }
    OnInit()
    {
        return this.AutoLongPressTime = CommonParamById_1.configCommonParamById.GetIntConfig("AutoLongPressTime");
        this.ActiveInteractGuideCount = CommonParamById_1.configCommonParamById.GetIntConfig("ActiveInteractGuideCount");
        this.ShowLongPressTime = CommonParamById_1.configCommonParamById.GetIntConfig("ShowLongPressTime");
        this.AutoInteractionGuideCount = CommonParamById_1.configCommonParamById.GetIntConfig("AutoInteractionGuideCount"), TsInteractionUtils_1.TsInteractionUtils.Init(), InteractConfirmController_1.InteractConfirmController.RegisterActions(), !0
    }
    OnClear()
    {
        return this.E_i?.clear();
        this.y_i = void 0;
        this.I_i = void 0;
        this.zxy();
        this.U_i?.clear(), TsInteractionUtils_1.TsInteractionUtils.Clear(), InteractConfirmController_1.InteractConfirmController.Clear();
        this.Ne0(), !0
    }
    OnLeaveLevel()
    {
        return TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(), !0
    }
    LoadInteractGuideData()
    {
        this.IsTriggerMobileGuide = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsTriggerMobileGuide, !1) ?? !1;
        this.IsTriggerDesktopGuide = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsTriggerDesktopGuide, !1) ?? !1
    }
    LoadAutoInteractionGuideAppearCount()
    {
        this.AutoInteractionGuideAppearCount = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.AutoInteractionGuideAppearCount, 0) ?? 0
    }
    SaveTriggerMobileGuide(t)
    {
        this.IsTriggerMobileGuide = t, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsTriggerMobileGuide, t)
    }
    SaveTriggerDesktopGuide(t)
    {
        this.IsTriggerDesktopGuide = t, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsTriggerDesktopGuide, t)
    }
    SaveAutoInteractionGuideAppearCount(t)
    {
        this.AutoInteractionGuideAppearCount = t, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.AutoInteractionGuideAppearCount, t)
    }
    IsInShowAutoInteractionGuideCountLimit()
    {
        return this.AutoInteractionGuideAppearCount < this.AutoInteractionGuideCount
    }
    w_i()
    {
        this.y_i = TsInteractionUtils_1.TsInteractionUtils.GetInteractionConfig("Common_Exit"), !this.y_i || this.y_i.交互选项组.Num() <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 17, "获取交互默认退出选项失败，请检查配置InteractionConfig是否有Common_Exit") : this.I_i = this.y_i.交互选项组.Get(0)
    }
    GetInteractEntitiesCount()
    {
        let t = 0;
        for (const e of this.R_i) e ? t += 1 < e.DirectOptionInstanceIds.length ? e.DirectOptionInstanceIds.length : 1 : t++;
        return t
    }
    GetInteractEntityByIndex(t)
    {
        let e = 0;
        for (const i of this.R_i)
            if (i && 1 < i.DirectOptionInstanceIds.length ? e += i.DirectOptionInstanceIds.length : e++, e > t) return i.EntityId;
        return -1
    }
    RefreshInteractEntities(e)
    {
        let t = 0;
        for (const r of this.R_i)
            if (r)
            {
                var i = r.GetEntity();
                if (i?.Valid)
                {
                    if (SceneItemCaptureComponent_1.VISION_CAPTURE_WITH_RANGE)
                    {
                        let t = !1;
                        for (const o of e) o.GetComponent(135)?.GetPawnNameKey() === SceneItemCaptureComponent_1.ABSORB_PAWN_NAME_KEY && (t = !0);
                        if (t) continue
                    }
                    var n = r.DirectOptionInstanceIds.length;
                    if (n <= 0) e.push(i);
                    this.CanAutoPickUp(i) && t++;
                    else
                    {
                        this.CanAutoPickUp(i) && (t += n);
                        for (let t = 0; t < n; t++) e.push(i)
                    }
                }
            } return this.x_i = e.length, e.sort((t, e) =>
        {
            t = t.GetComponent(219);
            e = e.GetComponent(219);
            t = t.GetInteractController().InteractEntity.Priority;
            return e.GetInteractController().InteractEntity.Priority - t
        }), t
    }
    GetInteractItemCount()
    {
        return this.x_i
    }
    CanAutoPickUp(t)
    {
        var e;
        return !!t?.Valid && !t.GetComponent(292)?.GetIsDisableOneClickCollection() && !(!(e = t.GetComponent(219))?.IsPawnInteractive() || !t.GetComponent(135)?.IsDropItem() && !e.IsCollection() && (!e.IsAnimationItem() || !(e = t.GetComponent(0))?.Valid || !(t = e.GetPbEntityInitData()) || !(e = t.ComponentsData) || e.CollectComponent.Disabled))
    }
    GetOptionInstanceIdByIndex(t)
    {
        let e = t;
        for (const i of this.R_i)
            if (i && 0 < i.DirectOptionInstanceIds.length)
            {
                if (e < i.DirectOptionInstanceIds.length) return i.DirectOptionInstanceIds[e];
                e -= i.DirectOptionInstanceIds.length
            }
        else e--;
        return -1
    }
    GetActiveOptionByIndex(t)
    {
        let e = t;
        for (const o of this.R_i)
            if (o)
            {
                var i, n;
                r = o.DirectOptionInstanceIds.length;
                if (0 < r)
                {
                    if (e < r) return i = this.GetInteractController(o.GetEntity());
                    n = o.DirectOptionInstanceIds[e], i?.GetOptionByInstanceId(n);
                    e -= r
                }
                else
                {
                    if (0 === e) return this.GetInteractController(o.GetEntity())?.GetInteractiveOption();
                    e--
                }
            }
        else
        {
            if (0 === e) return;
            e--
        }
    }
    GetOptionNameByIndex(t)
    {
        let e = t;
        for (const i of this.R_i)
            if (i && !i.IsAdvice && 0 < i.DirectOptionInstanceIds.length)
            {
                if (e < i.DirectOptionNames.length) return i.DirectOptionNames[e];
                e -= i.DirectOptionNames.length
            }
        else e--
    }
    GetConditionIconPath(t)
    {
        let e = t;
        for (const i of this.R_i)
            if (i && !i.IsAdvice && 0 < i.DirectOptionInstanceIds.length)
            {
                if (e < i.DirectOptionConditionIcon.length) return i.DirectOptionConditionIcon[e];
                e -= i.DirectOptionConditionIcon.length
            }
        else e--
    }
    GetToggleGray(t)
    {
        let e = t;
        for (const i of this.R_i)
            if (i && !i.IsAdvice && 0 < i.DirectOptionInstanceIds.length)
            {
                if (e < i.DirectOptionGray.length) return i.DirectOptionGray[e];
                e -= i.DirectOptionGray.length
            }
        else e--;
        return !1
    }
    GetCommonExitOption()
    {
        return this.I_i || this.w_i();
        this.I_i
    }
    EnterInteractCd(t = DEFAULT_CD)
    {
        this.T_i = TimeUtil_1.TimeUtil.GetServerTime() + t
    }
    InInteractCd()
    {
        return this.T_i > TimeUtil_1.TimeUtil.GetServerTime()
    }
    Jxy(t, e)
    {
        this.D_i.push(t);
        this.R_i.push(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InteractEntitiesChanged)
    }
    Zxy(t)
    {
        this.D_i.splice(t, 1);
        this.R_i.splice(t, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InteractEntitiesChanged)
    }
    zxy()
    {
        this.D_i.length = 0;
        this.R_i.length = 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InteractEntitiesChanged)
    }
    HandleInteractionHint(e, i; t = void 0)
    {
        if (e)
        {
            if (this.D_i.includes(i))
            {
                if (TsInteractionUtils_1.TsInteractionUtils.IsInteractHintViewOpened()) return
            }
            else this.Jxy(i, t);
            TsInteractionUtils_1.TsInteractionUtils.IsInteractHintViewOpened() ? 0 < this.D_i.length && TsInteractionUtils_1.TsInteractionUtils.UpdateInteractHintView() : TsInteractionUtils_1.TsInteractionUtils.OpenInteractHintView()
        }
        else
        {
            e = this.D_i.indexOf(i);
            if (-1 < e)
            {
                this.Zxy(e);
                let t = void 0;
                for (const n of this.U_i)
                    if (n[1].EntityId === i)
                    {
                        t = n[0];
                        break
                    } t && this.U_i.delete(t), 0 < this.D_i.length || this.HasExternalInteractInfos() ? TsInteractionUtils_1.TsInteractionUtils.UpdateInteractHintView() : TsInteractionUtils_1.TsInteractionUtils.CloseInteractHintView("InteractEntityIds为0, entityId:" + i)
            }
        }
    }
    CheckOptionUniqueness(t; e = void 0; i = -1)
    {
        var n, r;
        return 1 !== e.CustomOptionType && 3 !== e.CustomOptionType && !(e.IsUniqueness && e.UniequenessType === IAction_1.EInteractUniqueness.Closest && "" !== e.TidContent && -1 !== i && ((n = this.U_i.get(e.TidContent)) ? n.CurrentDistance > i && t !== n.EntityId ? (-1 < (r = this.D_i.indexOf(n.EntityId)) && this.Zxy(r); n.EntityId = t; n.CurrentDistance = i, 0) : t !== n.EntityId || (n.CurrentDistance = i, 0) : ((r = new SameTipInteract).EntityId = t; r.CurrentDistance = i; this.U_i.set(e.TidContent, r), 0)))
    }
    AddInteractOption(t, e, i, n, r)
    {
        var o = this.GetInteractController(t);
        return o ? (e = this.GetDynamicConfig(e)) ? o.AddDynamicInteractOption(e, i, n, r) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 19, "交互选项配置丢失，请确认前后端配置是否一致", ["PbDataId";
t.GetComponent(0)?.GetPbDataId()]), -1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 37, "AddInteractOption failed.InteractController is undefined", ["PbDataId";
t.GetComponent(0)?.GetPbDataId()]), -1)
    }
    RemoveInteractOption(t, e)
    {
        t = this.GetInteractController(t);
        return !!t && t.RemoveDynamicInteractOption(e)
    }
    ChangeOptionText(t, e, i)
    {
        t = this.GetInteractController(t);
        t && t.ChangeOptionText(e, i)
    }
    GetInteractController(t)
    {
        if (t)
        {
            t = t.GetComponent(219);
            if (t) return t.GetInteractController()
        }
    }
    SetInteractTarget(t)
    {
        this.A_i !== t && (this.A_i = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 37, "切换交互目标", ["entityId", t]), InputDistributeController_1.InputDistributeController.RefreshInputTag())
    }
    get CurrentInteractEntityId()
    {
        return this.A_i
    }
    SetInterctCreatureDataId(t)
    {
        this.P_i = t
    }
    get InteractCreatureDataId()
    {
        return this.P_i
    }
    get InteractCreatureDataLongId()
    {
        if (void 0 !== this.P_i) return MathUtils_1.MathUtils.NumberToLong(this.P_i)
    }
    get CurrentInteractUeActor()
    {
        if (this.A_i)
        {
            var t = EntitySystem_1.EntitySystem.Get(this.A_i);
            if (t) return t.GetComponent(1)?.Owner
        }
    }
    b_i()
    {
        var t = (0, puerts_1.$ref)("");
        let e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.InteractOptionConfigPath);
        if (PublicUtil_1.PublicUtil.IsUseTempData() || (e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.InteractOptionConfigPath)), UE.BlueprintPathsLibrary.FileExists(e))
        {
            if (UE.KuroStaticLibrary.LoadFileToString(t, e); t = (0, puerts_1.$unref)(t))
            {
                this.E_i = new Map;
                t = JSON.parse(t);
                if (t)
                    for (const i of t) i.Guid;
                this.E_i.set(i.Guid, i)
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 37, "不存在InteractOption配置文件。", ["Path", e])
    }
    GetDynamicConfig(t)
    {
        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {
            if (this.E_i || (this.E_i = new Map), !this.E_i.get(t))
            {
                var e = ConfigManager_1.ConfigManager.InteractOptionConfig.GetInteractionConfig(t);
                if (!e) return;
                var i = {
                    Guid: e.Guid,
                    Type: JSON.parse(e.Type),
                    Icon: e.Icon || void 0,
                    TidContent: "" !== e.TidContent ? e.TidContent : void 0,
                    Condition: void 0,
                    UniquenessTest: "" !== e.UniquenessTest ? e.UniquenessTest : void 0,
                    DoIntactType: "" !== e.DoIntactType ? e.DoIntactType : void 0,
                    Range: e.Range || void 0,
                    Duration: void 0,
                    OptionLockTypeList: e.OptionLockTypeList ? JSON.parse(e.OptionLockTypeList) : void 0
                };
                e.Condition && "" !== e.Condition && (i.Condition = JSON.parse(e.Condition)), e.Duration && "" !== e.Duration && (i.Duration = JSON.parse(e.Duration)), e.LongPressInteractConfig && "" !== e.LongPressInteractConfig && (i.LongPressInteractConfig = JSON.parse(e.LongPressInteractConfig));
                this.E_i.set(t, i)
            }
        }
        else this.S_i || (this.b_i(); this.S_i = !0);
        return this.E_i.get(t)
    }
    SetInteractionHintDisable(t)
    {
        (this.L_i = t) && TsInteractionUtils_1.TsInteractionUtils.CloseInteractHintView("外部设置交互界面隐藏")
    }
    get IsHideInteractHint()
    {
        return this.L_i
    }
    LockInteraction(t, e)
    {
        t = t?.GetComponent(219);
        t && t.Valid && t.SetServerLockInteract(e, "Interacting Notify")
    }
    GetInteractEntityIds()
    {
        return this.D_i
    }
    LockInteract(t)
    {
        ModelManager_1.ModelManager.InteractionModel.LockInteractionEntity ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 37, "交互锁定状态不支持多重锁定，请做到配置成对") : (this.LockInteractionEntity = t, (t = []).push(12), t.push(18), t.push(19), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(1, t))
    }
    RecoverInteractFromLock()
    {
        var t;
        this.LockInteractionEntity && (t = EntitySystem_1.EntitySystem.GetComponent(this.LockInteractionEntity, 219); this.LockInteractionEntity = void 0, ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(1), t?.AfterUnlockInteractionEntity(), InputDistributeController_1.InputDistributeController.RefreshInputTag())
    }
    RegisterExternalInteractInfo(t)
    {
        var e = this.Fe0++;
        return this.Oe0.push(
        {
            Id: e,
            Info: t
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 106, "[InteractionModel] 注册外部交互信息", ["Id", e], ["Text", t.Text]), TsInteractionUtils_1.TsInteractionUtils.UpdateInteractHintView(), e
    }
    UnregisterExternalInteractInfo(e)
    {
        var t = this.Oe0.findIndex(t => t.Id === e);
        0 <= t && (this.Oe0.splice(t, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 106, "[InteractionModel] 取消注册外部交互信息", ["Id", e]), TsInteractionUtils_1.TsInteractionUtils.UpdateInteractHintView())
    }
    GetExternalInteractInfos()
    {
        return this.Oe0
    }
    HasExternalInteractInfos()
    {
        return 0 < this.Oe0.length
    }
    GetExternalInteractInfoById(e)
    {
        return this.Oe0.find(t => t.Id === e)
    }
    TriggerExternalInteractCallback(t)
    {
        var e = this.GetExternalInteractInfoById(t);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 106, "[InteractionModel] 触发外部交互回调", ["Id", t]), e.Info.Callback())
    }
    Ne0()
    {
        this.Oe0 = [];
        this.Fe0 = 0
    }
}
exports.InteractionModel = InteractionModel;
//# sourceMappingURL=InteractionModel.js.map
