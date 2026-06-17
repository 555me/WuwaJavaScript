"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    DrinksData_1 = require("./DrinksData"),
    DrinksGamePlayProxy_1 = require("./DrinksGamePlayProxy"),
    DrinksSceneController_1 = require("./DrinksSceneController"),
    DrinksSoftDrinkData_1 = require("./DrinksSoftDrinkData");
class DrinksModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.GamePlayData = new DrinksData_1.DrinksData, this.SoftDrinkBaseMap = new Map,
            this.SoftDrinkMap = new Map, this.MixMap = new Map, this.DrinksProxy = void 0, this
            .SceneController = new DrinksSceneController_1.DrinksSceneController, this.GameplayOpenWay = 1, this
            .GameplayStamp = 0, this.GameplayFirstInvite = !0, this.GameplayIsMainQuest = !1, this
            .DrinksEntity = new Map, this.DrinksEntityRemaind = 0, this.zrC = () => {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.zrC),
                    TimerSystem_1.TimerSystem.Delay(() => {
                        var e, t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this
                            .DrinksEntityRemaind);
                        t && t.Valid && t.Entity && (t.Entity.GetComponent(0)
                                .GetVisible() || (e = this.GetRoleId(), ControllerHolder_1.ControllerHolder
                                    .CreatureController.SetEntityEnable(t.Entity, !0, "[Drinks] 显示调饮料NPC"),
                                    this.FlowSpecialRotationByRoleId(e, !0))), this.GetSceneController()
                            .HideNpc()
                    }, 500)
            }
    }
    OnInit() {
        return !0
    }
    OnClear() {
        return !0
    }
    CheckLevelIsUnlock(e) {
        var t, e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(e)
            .UnlockLevelConfigId;
        return 0 === e || !!(e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(e)) && (t =
                ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap())
            .has(e.RoleId) && t.get(e.RoleId)
            .FirstPass
    }
    SetUnlockConfig(e, t, r) {
        var i, n = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap();
        if (n.has(e)) return (i = n.get(e))
            .MaxLike ? void 0 : (i.MaxLike = void 0 !== r && r || i.MaxLike, i.FirstPass = void 0 !== t &&
                t || i.FirstPass, void n.set(e, i));
        n.set(e, {
            RoleId: e,
            FirstPass: t ?? !1,
            MaxLike: r ?? !1,
            RewardGet: !1
        })
    }
    SetRewardReceived(e) {
        var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap();
        t.has(e) && (t.get(e)
            .RewardGet = !0)
    }
    InitGame(e, t) {
        0 === this.SoftDrinkMap.size && this.InitSoftDrink(), this.GamePlayData.Init(e, t);
        e = this.GetCurrentPlayData(), t = ConfigManager_1.ConfigManager.DrinksConfig.GetRequireList(e
            .RequireId);
        this.DoEntityLogicOnInvited(), ControllerHolder_1.ControllerHolder.FlowController.StartFlow(t
            .ScriptName, t.ScriptId, t.ScriptStateId)
    }
    GetCurrentPlayData() {
        return this.GamePlayData.GetCurData()
    }
    GetCurrentFlavorValue() {
        return this.GamePlayData.GetFlavorValue()
    }
    GetCurrentFlavorValueForce() {
        return this.GamePlayData.GetCurFlavor(!0)
    }
    GetCurrentFlavorValueOnStart() {
        return this.GamePlayData.UpdateFlavorValue()
    }
    RegisterProxy(e) {
        e ? (this.DrinksProxy && Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77,
                "Proxy has been created."), this.DrinksProxy = new DrinksGamePlayProxy_1.DrinksPlayProxy) : this
            .DrinksProxy = void 0
    }
    GetProxy() {
        return this.DrinksProxy
    }
    GetSceneController() {
        return this.SceneController
    }
    InitSoftDrink() {
        var e;
        this.SoftDrinkMap.clear();
        for (const t of ConfigManager_1.ConfigManager.DrinksConfig.GetAllDrinkBase()) this.SoftDrinkMap.has(t
                .DrinkId) || (e = new DrinksSoftDrinkData_1.DrinksSoftDrinkData(t.DrinkId), this.SoftDrinkMap
                .set(t.DrinkId, e)), this.SoftDrinkBaseMap.set(t.Id, t.DrinkId), this.SoftDrinkMap.get(t
                .DrinkId)
            .UpdateConfig(t.QTENum, t.Id)
    }
    GetDrinksConfigById(e) {
        return 0 === this.SoftDrinkMap.size && this.InitSoftDrink(), this.SoftDrinkMap.get(e)
    }
    GetDrinksFlavorRange(e) {
        return this.SoftDrinkMap.get(e)
            .GetFlavorRange()
    }
    GetDrinksByBaseId(e) {
        e = this.SoftDrinkBaseMap.get(e);
        return this.SoftDrinkMap.get(e)
    }
    UpdateDrinkBase(e, t = !1) {
        var r = this.GetCurStep();
        this.GamePlayData.UpdateBase(r, e), this.DrinksProxy?.OnDrinkBaseSelected(e, t), t ? (this.GamePlayData
            .UpdateStepEnd(r, !0), this.DrinksProxy?.OnEnterDrinkBaseQTE()) : (this.GamePlayData
            .UpdateStepEnd(r, !1), (t = this.GamePlayData.GetDialogBubbleInfo(e)) && this.DrinksProxy
            ?.ActivateDialogBubble(t.ConfigId, t.IsLike))
    }
    OnDrinkBaseQTEEnd(e) {
        var t = this.GetCurStep();
        this.GamePlayData.UpdateBase(t, e), this.DrinksProxy?.OnLevelSequenceBegin(), this.DrinksProxy
            ?.UpdateRoleRequire(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                "MakeDrinkLikeChange")
    }
    UpdateBatching(e, t = !1) {
        var r, i = this.GetCurrentPlayData()
            .Batching;
        if (this.GamePlayData.UpdateBatching(e), this.DrinksProxy?.OnBatchingSelected(e, t), t) this
            .GamePlayData.UpdateStepEnd(2, !0), this.DrinksProxy?.UpdateRoleRequire(), 0 === e.size ? ((t =
                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(432))
                .FunctionMap.set(2, () => {
                    this.DrinksProxy?.OnNoBatchingConfirm(), this.DrinksProxy?.OnLevelSequenceBegin()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this
            .DrinksProxy?.OnLevelSequenceBegin();
        else if (this.GamePlayData.UpdateStepEnd(2, !1), i && e.size > i.length || !i && 0 < e.size)
            if (i)
                for (const s of e) i.includes(s) || (r = this.GamePlayData.GetDialogBubbleInfo(s)) && this
                    .DrinksProxy?.ActivateDialogBubble(r.ConfigId, r.IsLike);
            else
                for (const o of e) {
                    var n = this.GamePlayData.GetDialogBubbleInfo(o);
                    return void(n && this.DrinksProxy?.ActivateDialogBubble(n.ConfigId, n.IsLike))
                }
    }
    UpdateOrnament(e, t = !1) {
        this.GamePlayData.UpdateOrnament(e), this.DrinksProxy?.OnOrnamentSelected(t), t ? (this.GamePlayData
            .UpdateStepEnd(4, !0), this.FinishMixing()) : (this.GamePlayData.UpdateStepEnd(4, !1), (t = this
            .GamePlayData.GetDialogBubbleInfo(e)) && this.DrinksProxy?.ActivateDialogBubble(t.ConfigId,
            t.IsLike))
    }
    FinishMixing() {
        this.GetSceneController()
            .PlayShowDrinks(), this.DrinksProxy?.OnFinishMixing()
    }
    GetCurStep() {
        return this.GamePlayData.GetCurStep()
    }
    GetRoleId() {
        return this.GamePlayData.RoleId
    }
    EnterNextStep() {
        var e;
        this.GamePlayData.EnterNextStep(), this.DrinksProxy?.UpdateGameStep(!0), 4 === this.GetCurStep() && (e =
            this.GamePlayData.GetDialogHintBubbleInfo()) && this.DrinksProxy?.ActivateDialogBubble(e
            .ConfigId, e.IsLike)
    }
    BackToPrevStep() {
        var e = this.GetCurStep(),
            e = (this.GamePlayData.BackToPrevStep(), this.DrinksProxy.BackToPrev(e));
        TimerSystem_1.TimerSystem.Delay(() => {
            this.DrinksProxy?.UpdateRoleRequire(), this.DrinksProxy?.UpdateGameStep(!0)
        }, e)
    }
    RestartGame() {
        this.GamePlayData.RestartGame();
        var e = this.DrinksProxy.BackToPrev(0);
        TimerSystem_1.TimerSystem.Delay(() => {
            this.DrinksProxy?.UpdateRoleRequire(), this.DrinksProxy?.UpdateGameStep(!0)
        }, e)
    }
    GetRoleState() {
        var e = this.GamePlayData.GetRequireConfig(),
            t = this.GamePlayData.GetCurData();
        let r = this.gXf(e.RoleLikeSetting);
        var i, n = this.GamePlayData.GetRequireId(),
            [s, o] = this.CXf(),
            s = (r += s, this.GetCurStep(), new Set);
        return this.GamePlayData.SelectedEndMap.get(0) && 0 !== t.DrinkBase[0] && s.add(this.SoftDrinkBaseMap
            .get(t.DrinkBase[0])), this.GamePlayData.SelectedEndMap.get(1) && 0 !== t.DrinkBase[1] && s.add(
            this.SoftDrinkBaseMap.get(t.DrinkBase[1])), 0 !== e.DrinkNeedV2 && (i = {
                RequireId: n,
                Type: 1,
                Completed: !1
            }, s.has(e.DrinkNeedV2) && (i.Completed = !0, r += e.DrinkLikePoint), o.push(i), this
            .GamePlayData.SelectedEndMap.get(1)), 0 !== e.BatchingNeedV2 && (s = {
                RequireId: n,
                Type: 2,
                Completed: !1
            }, this.GamePlayData.SelectedEndMap.get(2) && t.Batching && t.Batching.includes(e
                .BatchingNeedV2) && (r += e.BatchingLikePoint, s.Completed = !0), o.push(s), this
            .GamePlayData.SelectedEndMap.get(2)), 0 !== e.OrnamentNeedV2 && (i = {
            RequireId: n,
            Type: 3,
            Completed: !1
        }, t.Ornament === e.OrnamentNeedV2 && (r += e.OrnaLike, i.Completed = !0), o.push(i)), [r, o]
    }
    CXf() {
        let e = 0;
        var t = [],
            r = this.GamePlayData.GetRequireConfig(),
            i = this.GamePlayData.GetRequireId(),
            r = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorRangeGroup(r.FlavorRequire),
            n = this.GamePlayData.GetCurFlavor();
        for (const h of r) {
            var s = h.FlavorValues[0],
                o = h.FlavorValues[1],
                a = n[h.FlavorTypeRef],
                s = {
                    RequireId: i,
                    Type: 0,
                    FlavorRangeId: h.Id,
                    Completed: s < a && a < o
                };
            e += s.Completed ? h.FlavorLikeValue[0] : 0 === a ? h.FlavorLikeValue[2] : h.FlavorLikeValue[1], t
                .push(s)
        }
        return [e, t]
    }
    gXf(e) {
        let t = 0;
        var r, i = this.GamePlayData.GetCurData(),
            n = new Map;
        this.GamePlayData.SelectedEndMap.get(0) && 0 !== i.DrinkBase[0] && (r = this.SoftDrinkBaseMap.get(i
                .DrinkBase[0]), n.set(r, n.has(r) ? n.get(r) + 1 : 1)), this.GamePlayData.SelectedEndMap.get(
            1) && 0 !== i.DrinkBase[1] && (r = this.SoftDrinkBaseMap.get(i.DrinkBase[1]), n.set(r, n.has(r) ? n
                .get(r) + 1 : 1));
        for (const v of e) {
            var s = ConfigManager_1.ConfigManager.DrinksConfig.GetRoleLikeDrink(v),
                o = s.LikeStatus ? 1 : -1;
            let e = !0;
            if (0 < s.LinkDrinkBase.length) {
                var a, h, l = new Map;
                e = !0;
                for (const d of s.LinkDrinkBase) l.set(d, l.has(d) ? l.get(d) + 1 : 1);
                for ([a, h] of l)(n.get(a) ?? 0) < h && (e = !1);
                e && (t += s.DrinkLikePoint * o)
            }
            var f = new Set;
            if (0 < s.LinkBatching.length && i.Batching && this.GamePlayData.SelectedEndMap.get(2)) {
                f.clear(), e = !0;
                for (const _ of s.LinkBatching) f.add(_);
                for (const g of f)
                    if (!i.Batching.includes(g)) {
                        e = !1;
                        break
                    } e && (t += s.BatchingLikePoint * o)
            }
            for (const C of s.LinkOrnament) i.Ornament === C && (t += s.OrnamentLikePoint * o)
        }
        return t
    }
    GetMixConfig(e) {
        if (0 === this.SoftDrinkMap.size && this.InitSoftDrink(), 0 === this.MixMap.size)
            for (const o of ConfigManager_1.ConfigManager.DrinksConfig.GetAllMix()) this.MixMap.set(o.Id, o
                .MixArray);
        var t, r, i = this.SoftDrinkBaseMap.get(e[0]),
            e = this.SoftDrinkBaseMap.get(e[1]),
            n = Math.min(i, e),
            s = Math.max(i, e);
        for ([t, r] of this.MixMap)
            if (n === r[0] && s === r[1]) return ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkMix(t)
    }
    GetCameraNameByLevelId(e) {
        var e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(e);
        if (void 0 !== e) return e = e.CameraId, ConfigManager_1.ConfigManager.UiCameraAnimationConfig
            .GetUiCameraMappingConfigById(e)
            ?.ViewName
    }
    GetCameraSettingNameByLevelId(e) {
        var e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(e);
        if (void 0 !== e) return e = e.CameraId, ConfigManager_1.ConfigManager.UiCameraAnimationConfig
            .GetUiCameraMappingConfigById(e)
            ?.DefaultUiCameraSettingsName
    }
    GetLikenessMax() {
        var e = this.GetCurrentPlayData()
            .RequireId;
        return ConfigManager_1.ConfigManager.DrinksConfig.GetRequireList(e)
            .ScoreMax
    }
    GetSelectedEndMap() {
        var e = this.GetCurStep();
        return this.GamePlayData.SelectedEndMap.get(e) ?? !1
    }
    GmTestCode(e, t) {
        for (var [r] of this.GamePlayData.SelectedEndMap) this.GamePlayData.SelectedEndMap.set(r, !0);
        0 === this.SoftDrinkMap.size && this.InitSoftDrink(), this.GamePlayData.CurStep = 4, this.GamePlayData
            .Data = e, this.GamePlayData.RoleId = t, this.GamePlayData.RequireId = e.RequireId, this
            .GamePlayData.UpdateFlavorValue()
    }
    GetCurPreferenceLevel() {
        var [e] = this.GetRoleState(), t = this.GetLikenessMax();
        return e <= 0 ? 0 : e < t ? 1 : 2
    }
    CheckRedDot() {
        var e = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
        if (e && e.IsFunctionUnlocked(2)) {
            var t, r = e.GetDrinksProgressMap(),
                e = ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite();
            for ([, t] of r)
                if (t.FirstPass && !t.RewardGet) return !0;
            if (e.length !== r.size) {
                var i = new Set;
                for (const s of e) r.has(s.RoleId) || this.CheckLevelIsUnlock(s.Id) && i.add(s.Id);
                var n = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .DrinksUnlockLevelClicked);
                if (!n) return !0;
                for (const o of i)
                    if (!n.has(o)) return !0
            }
        }
        return !1
    }
    CheckIsDrinksEntity(e) {
        this.InitDrinksEntity();
        for (var [, t] of this.DrinksEntity)
            if (t === e) return !0;
        return !1
    }
    HideNpcByEntityId(e) {
        var t;
        this.CheckIsDrinksEntity(e) && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))
            ?.Valid && t.Entity && this.DrinksEntityRemaind !== e && ControllerHolder_1.ControllerHolder
            .CreatureController.SetEntityEnable(t.Entity, !1, "[Drinks] 隐藏调饮料NPC")
    }
    HideMainQuestNpcByEntityId() {
        var e;
        this.CheckIsDrinksEntity(this.DrinksEntityRemaind) && (e = ModelManager_1.ModelManager.CreatureModel
                .GetEntityByPbDataId(this.DrinksEntityRemaind))
            ?.Valid && e.Entity && (this.DrinksEntityRemaind = 0, ControllerHolder_1.ControllerHolder
                .CreatureController.SetEntityEnable(e.Entity, !1, "[Drinks] 隐藏主线调饮料NPC"))
    }
    InitDrinksEntity() {
        if (0 === this.DrinksEntity.size)
            for (const e of ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite()) this.DrinksEntity.set(e
                .RoleId, e.EntityId)
    }
    DoEntityLogicOnInvited() {
        var e, t, r = this.GetRoleId();
        this.InitDrinksEntity();
        for ([e, t] of this.DrinksEntity) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            i?.Valid && i.Entity && (e === r ? (this.DrinksEntityRemaind = t, this
            .DoLogicOnInvitePlotFadeIn()) : ControllerHolder_1.ControllerHolder.CreatureController
                .SetEntityEnable(i.Entity, !1, "[Drinks] 隐藏调饮料NPC"))
        }
    }
    DoLogicOnInvitePlotFadeIn() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.zrC)
    }
    EntityShowOnOpenInviteView() {
        this.InitDrinksEntity();
        for (var [e, t] of this.DrinksEntity) {
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            t?.Valid && t.Entity && (this.FlowSpecialRotationByRoleId(e, !0), ControllerHolder_1
                .ControllerHolder.CreatureController.SetEntityEnable(t.Entity, !0, "[Drinks] 显示调饮料NPC"))
        }
    }
    EntityHideOnCloseInviteView() {
        for (var [, e] of this.DrinksEntity) this.DrinksEntityRemaind !== e && ((e = ModelManager_1.ModelManager
                .CreatureModel.GetEntityByPbDataId(e))
            ?.Valid && e.Entity) && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e
            .Entity, !1, "[Drinks] 隐藏调饮料NPC")
    }
    FlowSpecialRotationByRoleId(e, t) {
        this.InitDrinksEntity();
        var r = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfigByRole(e);
        2 === r.FlowRotation.length && (e = this.DrinksEntity.get(e), e = ModelManager_1.ModelManager
                .CreatureModel.GetEntityByPbDataId(e), r = ModelManager_1.ModelManager.CreatureModel
                .GetEntityByPbDataId(r.FlowRotation[1]), e && e.Valid && e.Entity && ControllerHolder_1
                .ControllerHolder.CreatureController.SetEntityEnable(e.Entity, t, "[Drinks] 卡特殊处理"), r) && r
            .Valid && r.Entity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r
                .Entity, !t, "[Drinks] 卡特殊处理")
    }
}
exports.DrinksModel = DrinksModel;
//# sourceMappingURL=DrinksModel.js.map
