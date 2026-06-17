"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiDefine_1 = require("../../Ui/Define/UiDefine"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiInteractLogReport_1 = require("../../Ui/LogReport/UiInteractLogReport"),
    UiManager_1 = require("../../Ui/UiManager"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    RoleOrnamentDefine_1 = require("../Ornament/RoleOrnamentDefine"),
    VisionRecommendController_1 = require("../Phantom/PhantomBattle/VisionRecommendController"),
    RoleLangCustomDefine_1 = require("../RoleLangCustomModel/RoleLangCustomDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    UiRoleUtils_1 = require("../UiComponent/UiRoleUtils"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    WeaponInstance_1 = require("../Weapon/WeaponInstance"),
    RoleLevelUpSuccessController_1 = require("./RoleLevel/RoleLevelUpSuccessController"),
    RoleUtils_1 = require("./RoleUtils");
class RoleController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return InputManager_1.InputManager.RegisterOpenViewFunc("RoleRootView", RoleController.F1o), !0
    }
    static GO_() {
        return !!ModelManager_1.ModelManager.TowerModel.CheckInTower() || !!(ModelManager_1.ModelManager
            .BossRushModel?.CheckInBossRush() || ModelManager_1.ModelManager.ShipTowerModel
            ?.CheckInBattleShipTower() || ControllerHolder_1.ControllerHolder.LordGymController
            .IsInLordGymDungeon() || ControllerHolder_1.ControllerHolder.AdamSmasherController
            .IsInAdamSmasherDungeon())
    }
    static OpenRoleMainView(e, o = 0, r = [], t = void 0, n) {
        this.OpenRoleMainViewByParam({
            AgentType: e,
            SelectRoleId: o,
            RoleIdList: r,
            OpenTabView: t,
            FinishCallback: n,
            TeamPositionType: 0,
            Source: 0
        })
    }
    static OpenRoleMainViewByParam(e) {
        var o = e.SelectRoleId ?? 0,
            r = e.RoleIdList ?? [],
            t = ModelManager_1.ModelManager.RoleModel.GetRoleViewAgent(e.AgentType),
            n = e.TeamPositionType ?? 0;
        t.Init(r, o, e.OpenTabView, e.Source), t.TeamPositionType = n, UiManager_1.UiManager.OpenView(
            "RoleRootView", t, e.FinishCallback)
    }
    static OpenRoleViewByViewModel(e, o) {
        this.MWd(o.RoleId, e) && UiManager_1.UiManager.OpenView(e, o)
    }
    static CloseAndOpenRoleViewByViewModel(e, o, r) {
        this.MWd(r.RoleId, o) && UiManager_1.UiManager.CloseAndOpenView(e, o, r)
    }
    static MWd(e, o) {
        var r = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "角色不存在: " + e), !1;
        var e = r.GetLevelData(),
            t = e.GetRoleNeedBreakUp(),
            n = !t && !e.GetRoleIsMaxLevel();
        switch (o) {
            case "RoleLevelUpView":
                return n;
            case "RoleBreachView":
                return t;
            case "RoleBreachSuccessView":
            case "WeaponReplaceView":
                return !0;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "无法通过该接口打开界面: " + o), !1
        }
    }
    static CloseAndOpenRoleMainView(e, o, r = 0, t = [], n = void 0, l) {
        o = ModelManager_1.ModelManager.RoleModel.GetRoleViewAgent(o);
        o.Init(t, r, n), UiManager_1.UiManager.CloseAndOpenView(e, "RoleRootView", o, l)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("RoleRootView", RoleController.CanOpenView,
            "RoleController.CanOpenView"), UiManager_1.UiManager.AddOpenViewCheckFunction(
            "RoleDevelopRootView", RoleController.CanOpenRoleDevelopView,
            "RoleController.CanOpenRoleDevelopView"), UiManager_1.UiManager.AddOpenViewCheckFunction(
            "RoleDevelopSelectTargetView", RoleController.CanOpenRoleDevelopView,
            "RoleController.CanOpenRoleDevelopSelectTargetView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoleRootView", RoleController.CanOpenView),
            UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoleDevelopRootView", RoleController
                .CanOpenRoleDevelopView), UiManager_1.UiManager.RemoveOpenViewCheckFunction(
                "RoleDevelopSelectTargetView", RoleController.CanOpenRoleDevelopView)
    }
    static CheckCharacterInBattleTag(e = !1) {
        var o = Global_1.Global.BaseCharacter;
        return !(e && this.Tdp() || !o) && o.CharacterActorComponent.Entity.CheckGetComponent(221)
            .HasTag(1996802261)
    }
    static Tdp() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("IgnoreInBattleTagInstSubTypeList") ??
            [],
            o = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 95, "检查无视战斗状态的副本列表", ["ignoreList", e], ["id",
            o]), 0 === o || !(!(o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(o)) || !e
            .includes(o.InstSubType))
    }
    static CheckCharacterInBattleTagAndShowTips(e = !1) {
        return !!RoleController.CheckCharacterInBattleTag(e) && (ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsById("ForbiddenActionInFight"), !0)
    }
    static OnSelectedRoleChange(e, o) {
        var r = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        this.RefreshUiSceneRoleActor(r, e, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSelectedRoleChanged)
    }
    static SetRoleMorphType(e, o) {
        e = e.Model?.GetComponent(17);
        e && e.SetMorphType(o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnRoleMorphTypeChanged)
    }
    static async RefreshUiSceneRoleActorAsync(e, o, r, t = void 0) {
        const n = new CustomPromise_1.CustomPromise;
        this.RefreshUiSceneRoleActor(e, o, r, () => {
            t?.(), n.SetResult()
        }), await n.Promise
    }
    static RefreshUiSceneRoleActor(e, o, r, t = void 0) {
        var n = e.Model?.CheckGetComponent(13);
        n?.RoleDataId === o && n?.RoleSkinId === r || ((e.Model?.CheckGetComponent(15))
            ?.LoadModelByRoleDataId(o, r, !0, () => {
                t?.(), UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(e)
            }), UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                "BP_UIShowRoom"), 1) && UiSceneManager_1.UiSceneManager.AddUiShowRoomShowActor(e, !0))
    }
    static OnSelectedRoleChangeByConfig(e, o, r = void 0) {
        this.RefreshUiSceneRoleActorByConfigId(e, o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSelectedRoleChanged)
    }
    static RefreshUiSceneRoleActorByConfigId(e, o, r = void 0) {
        const t = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        (t.Model?.CheckGetComponent(13))
        ?.RoleConfigId !== e && ((t.Model?.CheckGetComponent(15))
            ?.LoadModelByRoleConfigId(e, o, !0, () => {
                r?.(), UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(t)
            }), UiSceneManager_1.UiSceneManager.AddUiShowRoomShowActor(t, !0))
    }
    static async LoadUiSceneRoleActorByConfigIdAsync(e, o, r) {
        const t = new CustomPromise_1.CustomPromise;
        e = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(e);
        return (e.Model?.CheckGetComponent(15))
            ?.LoadModelByRoleConfigId(o, r, !0, () => {
                t.SetResult(void 0)
            }), await t.Promise, e
    }
    static ShowUiSceneActorAndShadow(e) {
        var o = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
            ?.Model,
            o = (o && UiModelUtil_1.UiModelUtil.SetVisible(o, !0), UE.KuroCollectActorComponent.GetActorWithTag(
                FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1));
        o && o.SetActorHiddenInGame(!e)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RedDotStart, RoleController.V1o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleController.xkt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, RoleController.H1o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, RoleController.iZe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnResponseCommonItemFinished, RoleController.m30)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RedDotStart, RoleController.V1o),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleController.xkt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, RoleController.H1o),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, RoleController.iZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnResponseCommonItemFinished,
                RoleController.m30)
    }
    static async RequestRoleDevelopDependentData() {
        await Promise.all([ControllerHolder_1.ControllerHolder.HandBookController.RoleIllustratedInfoRequest(),
            RoleController.RequestRoleDevelopConfig(), ControllerHolder_1.ControllerHolder
            .HandBookController.SendIllustratedInfoRequestAsync([1])
        ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("RoleDev", 97, "培养依赖数据请求完成")
    }
    static RequestRoleDevelopVisionRecommendData() {
        for (const o of ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData()) {
            var e = o.GetId();
            VisionRecommendController_1.VisionRecommendController.RequestRoleVisionRecommendData(e),
                VisionRecommendController_1.VisionRecommendController.RequestRoleVisionRecommendAttr(e),
                VisionRecommendController_1.VisionRecommendController.RequestRoleVisionMainPhantom(e)
        }
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(29254, e => {
                ModelManager_1.ModelManager.RoleModel.UpdateRoleInfoByServerData(e.Y7n)
            }), Net_1.Net.Register(20460, e => {
                ModelManager_1.ModelManager.RoleModel.RoleAttrUpdate(e.Q6n, e.bws, e.Bws)
            }), Net_1.Net.Register(29753, e => {
                var o = e.RUs.Q6n;
                ModelManager_1.ModelManager.RoleModel.UpdateRoleInfo(e.RUs), ModelManager_1.ModelManager
                    .NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleDataItem, o),
                    ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.PersonalDataItem, o), ModelManager_1.ModelManager
                    .PersonalModel.SetPersonalTipState(!0), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RoleSelectionListUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.ActiveRole, o)
            }), Net_1.Net.Register(15230, e => {
                ModelManager_1.ModelManager.RoleModel.RoleLevelUp(e.Q6n, e.U8n, e.F6n)
            }), Net_1.Net.Register(26349, e => {
                void 0 !== e && ModelManager_1.ModelManager.RoleModel.RoleResonanceLockFinish(e)
            }), Net_1.Net.Register(24328, e => {
                void 0 !== e && ModelManager_1.ModelManager.RoleModel.RoleSkillLevelUp(e.Q6n, e.ixs)
            }), Net_1.Net.Register(18667, e => {
                e && ModelManager_1.ModelManager.RoleModel.RoleNameUpdate(e.Q6n, e.H8n)
            }), Net_1.Net.Register(19214, e => {
                !e.X41 || ModelManager_1.ModelManager.RoleModel.IsInRoleTrial || ModelManager_1.ModelManager
                    .PlotModel.InSeamlessFormation || ModelManager_1.ModelManager.PlotModel
                    .InDigitalScreen || !ModelManager_1.ModelManager.GameModeModel.WorldDone ||
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                        "TrialRoleAdd"), ModelManager_1.ModelManager.TeleportModel.SetAllowTeleportByUi(e
                        .xb_, "TrialRole"), ControllerHolder_1.ControllerHolder.InstanceDungeonController
                    .UpdateTrialRoleDungeonWhiteList(e.Ub_), ModelManager_1.ModelManager.RoleModel
                    .RoleTrialIdList.clear();
                for (const o of e.C5n) ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.add(o);
                !ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && 0 < ModelManager_1.ModelManager
                    .RoleModel.RoleTrialIdList.size && (ModelManager_1.ModelManager.RoleModel
                        .IsInRoleTrial = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Role", 10,
                        "进入角色试用状态")
            }), Net_1.Net.Register(27594, e => {
                e.X41 && ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && !ModelManager_1.ModelManager
                    .PlotModel.InSeamlessFormation && !ModelManager_1.ModelManager.PlotModel
                    .InDigitalScreen && ModelManager_1.ModelManager.GameModeModel.WorldDone &&
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                        "TrialRoleDetach"), ModelManager_1.ModelManager.TeleportModel.SetAllowTeleportByUi(e
                        .xb_, "TrialRole"), ControllerHolder_1.ControllerHolder.InstanceDungeonController
                    .UpdateTrialRoleDungeonWhiteList(e.Ub_), ModelManager_1.ModelManager.RoleModel
                    .RoleTrialIdList.clear();
                for (const o of e.C5n) ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.add(o);
                ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && ModelManager_1.ModelManager.RoleModel
                    .RoleTrialIdList.size <= 0 && (ModelManager_1.ModelManager.RoleModel.IsInRoleTrial = !1,
                        Log_1.Log.CheckInfo()) && Log_1.Log.Info("Role", 10, "角色试用状态结束")
            }), Net_1.Net.Register(28786, e => {
                e && ModelManager_1.ModelManager.RoleModel.UpdateRoleSkillNodeData(e.Q6n, e.dxs)
            }), Net_1.Net.Register(27569, e => {
                if (e) {
                    var o = new Map,
                        r = e.zPs;
                    for (const n of Object.keys(r)) {
                        var t = Number(n);
                        o.set(t, r[t])
                    }
                    ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorCondition(o), ModelManager_1
                        .ModelManager.RoleModel.UpdateRoleFavorData(e.JPs)
                }
            }), Net_1.Net.Register(19169, e => {
                e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorDataSingle(e.ZPs)
            }), Net_1.Net.Register(28842, e => {
                e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddFavorItem, [{
                    IncId: 0,
                    ItemId: e.L8n
                }, e.m9n])
            }), Net_1.Net.Register(26874, e => {
                if (e) {
                    var o = new Map,
                        r = e.zPs;
                    for (const n of Object.keys(r)) {
                        var t = Number(n);
                        o.set(t, r[t])
                    }
                    ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorCondition(o)
                }
            }), Net_1.Net.Register(18648, e => {
                e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorNewCanUnLockId(e)
            }), Net_1.Net.Register(28203, e => {
                e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorLevelAndExp(e)
            }), Net_1.Net.Register(15119, this.IOd), Net_1.Net.Register(29937, e => {
                for (const o of e.T5f) this.u9f(o.Q6n, o.b5f, !1)
            }), Net_1.Net.Register(25775, e => {
                for (const o of e.T5f) this.u9f(o.Q6n, o.b5f)
            }), Net_1.Net.Register(24769, this.X4p), Net_1.Net.Register(26812, this.Y4p), Net_1.Net.Register(
                25393, this.pFC), Net_1.Net.Register(18035, this.vFC), Net_1.Net.Register(23569, this.QXp),
            Net_1.Net.Register(28906, this.yFC)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29254), Net_1.Net.UnRegister(20460), Net_1.Net.UnRegister(29753), Net_1.Net
            .UnRegister(15230), Net_1.Net.UnRegister(26349), Net_1.Net.UnRegister(24328), Net_1.Net.UnRegister(
                18667), Net_1.Net.UnRegister(19214), Net_1.Net.UnRegister(27594), Net_1.Net.UnRegister(28786),
            Net_1.Net.UnRegister(27569), Net_1.Net.UnRegister(19169), Net_1.Net.UnRegister(28842), Net_1.Net
            .UnRegister(18648), Net_1.Net.UnRegister(28203), Net_1.Net.UnRegister(15119), Net_1.Net.UnRegister(
                29937), Net_1.Net.UnRegister(25775), Net_1.Net.UnRegister(25393), Net_1.Net.UnRegister(18035),
            Net_1.Net.UnRegister(23569), Net_1.Net.UnRegister(28906), Net_1.Net.UnRegister(24769), Net_1.Net
            .UnRegister(26812)
    }
    static IsInRoleTrial() {
        return ModelManager_1.ModelManager.RoleModel.IsInRoleTrial
    }
    static SendPbUpLevelRoleRequest(e, o, r) {
        var t;
        !o || o.length <= 0 || ((t = Protocol_1.Aki.Protocol.K_s.create())
            .Q6n = e, t.O9n = o, Net_1.Net.Call(19975, t, e => {
                e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.RoleModel
                        .RoleLevelUpReceiveItem(e._vs), ModelManager_1.ModelManager.RoleModel
                        .RoleLevelUp(e.Q6n, e.U8n, e.F6n), r()) : ControllerHolder_1
                    .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 27963))
            }))
    }
    static SendPbOverRoleRequest(e) {
        var o = Protocol_1.Aki.Protocol.X_s.create();
        o.Q6n = e, Net_1.Net.Call(28022, o, e => {
            e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel
                .RoleBreakUp(e.Q6n, e.txs) : ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.Cvs, 27643))
        })
    }
    static SendPbUpLevelSkillRequest(o, r) {
        if (!RoleController.CheckCharacterInBattleTagAndShowTips()) {
            var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(o);
            if (!e.IsTrialRole()) {
                var e = Protocol_1.Aki.Protocol.J_s.create(),
                    t = (e.Q6n = o, ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(r));
                e.r5n = t.SkillId;
                const n = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(o, r);
                Net_1.Net.Call(24568, e, e => {
                    e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (this
                            .ShowSkillTreeLevelUpSuccessView(r, n, o), ModelManager_1.ModelManager
                            .RoleModel.RoleSkillLevelUp(e.Q6n, e.ixs), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.SkillTreeNodeLevelUp, r)) :
                        ControllerHolder_1.ControllerHolder.ErrorCodeController
                        .OpenErrorCodeTipView(e.Cvs, 26049))
                })
            }
        }
    }
    static SendRoleSkillQuickLevelUpRequest(o, r, t) {
        if (!RoleController.CheckCharacterInBattleTagAndShowTips() && !RoleUtils_1.RoleUtils.IsTrialRole(o)) {
            var e = Protocol_1.Aki.Protocol.DCp.create(),
                n = (e.Q6n = o, ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(r));
            e.r5n = n.SkillId, e.Ul1 = t;
            const l = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(o, r);
            Net_1.Net.Call(27268, e, e => {
                e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (this.ShowSkillTreeLevelUpSuccessView(
                            r, l, o, t), e.J6n && ModelManager_1.ModelManager.RoleModel
                        .UpdateRoleInfo(e.J6n), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.SkillTreeNodeLevelUp, r)) : ControllerHolder_1
                    .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24955))
            })
        }
    }
    static SendResonanceUnlockRequest(e) {
        if (!RoleController.CheckCharacterInBattleTagAndShowTips()) {
            const t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
            var o;
            t.IsTrialRole() || ((o = Protocol_1.Aki.Protocol.Ius.create())
                .Q6n = e, Net_1.Net.Call(21324, o, e => {
                    var o, r;
                    e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (t.GetResonanceData()
                            .SetResonantChainGroupIndex(e.mxs), o = e.mxs - 1, r = {
                                Title: "Text_ResonanceUnlockSuccess_Text",
                                TextList: [{
                                    TextId: (r = ModelManager_1.ModelManager.RoleModel
                                            .GetRoleResonanceConfigList(t))[o]
                                        .AttributesDescription,
                                    Params: r[o].AttributesDescriptionParams
                                }],
                                ClickFunction: () => {
                                    UiInteractLogReport_1.UiInteractLogReport
                                        .ReportSpaceKeyInteract(7)
                                }
                            }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController
                            .OpenSuccessEffectView(r), EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.UpdateRoleResonanceDetailView)) : ControllerHolder_1
                        .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 15171))
                }))
        }
    }
    static SendRoleSkillViewRequest(e, o, r) {
        ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e) || ModelManager_1.ModelManager.RoleModel
            .GetRoleDataById(e);
        var t = ModelManager_1.ModelManager.RoleModel.GetCurRoleSkillViewDataLocal(e, o),
            e = ModelManager_1.ModelManager.RoleModel.GetNextRoleSkillViewDataLocal(e, o);
        ModelManager_1.ModelManager.RoleModel.UpdateRoleSkillViewData(t, e, o), r?.()
    }
    static OpenTeamRoleSelectView(e) {
        UiManager_1.UiManager.OpenView("TeamRoleSelectView", e)
    }
    static PlayRoleMontage(e, o = !1, r = !1, t = !1) {
        (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
            ?.Model?.CheckGetComponent(18))
        ?.SetState(e, o, r, t)
    }
    static SendRoleActivateSkillRequest(o, r) {
        var e;
        RoleController.CheckCharacterInBattleTagAndShowTips() || ModelManager_1.ModelManager.RoleModel
            .GetRoleInstanceById(o)
            .IsTrialRole() || ((e = Protocol_1.Aki.Protocol.Sus.create())
                .Q6n = o, e.qHn = r, Net_1.Net.Call(18805, e, e => {
                    e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (this.ShowSkillTreeLevelUpSuccessView(
                            r, 0, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .SkillTreeNodeActive, r)) : ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 24182))
                }))
    }
    static SendRoleFavorListRequest() {
        var e = Protocol_1.Aki.Protocol.Uts.create();
        Net_1.Net.Call(20388, e, e => {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel
                .UpdateRoleFavorData(e.JPs) : ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21395))
        })
    }
    static async SendRoleFavorListRequestAsync() {
        var e = Protocol_1.Aki.Protocol.Uts.create();
        const o = new CustomPromise_1.CustomPromise;
        Net_1.Net.Call(20388, e, e => {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel
                .UpdateRoleFavorData(e.JPs) : ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21395)), o.SetResult()
        }, UiDefine_1.UI_REQUEST_TIMEOUT), await o.Promise
    }
    static SendRoleFavorUnLockRequest(e, r, o) {
        var t = Protocol_1.Aki.Protocol.kts.create();
        t.H9n = e, t.Q6n = r, t.F7n = o, Net_1.Net.Call(24224, t, e => {
            var o;
            e && (o = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.Q6n)
                .GetFavorData(), e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? o.UpdateUnlockId(e.H9n,
                    r, e.F7n) : ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.G9n, 20429))
        })
    }
    static SendRoleActiveRequest(e) {}
    static CheckRoleTargetLevel(o) {
        var r = ModelManager_1.ModelManager.RoleModel.GetAllRoleList();
        if (r) {
            var t = r.length;
            for (let e = 0; e < t; e++) {
                var n = r[e].GetLevelData();
                if (n && n.GetLevel() > o) return !0
            }
        }
        return !1
    }
    static CheckRoleSkillTargetLevel(o) {
        var r = ModelManager_1.ModelManager.RoleModel.GetAllRoleList();
        if (r) {
            var t = r.length;
            for (let e = 0; e < t; e++) {
                var n = r[e].GetSkillData();
                if (n) {
                    var l = n.GetAllSkillLevel(),
                        a = l.length;
                    for (let e = 0; e < a; e++)
                        if (o <= l[e]) return !0
                }
            }
        }
        return !1
    }
    static ShowSkillTreeLevelUpSuccessView(e, o, r, t) {
        var n = t ?? o + 1;
        switch (ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e)
            .NodeType) {
            case 4:
                this.ShowAttributeNodeLevelUpSuccessView(e);
                break;
            case 3:
                this.ShowOuterSkillNodeLevelUpSuccessView(e, r);
                break;
            case 1:
            case 2:
                this.ShowInnerSkillNodeLevelUpSuccessView(e, o, n)
        }
    }
    static ShowAttributeNodeLevelUpSuccessView(e) {
        e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e), e = {
            Title: "Text_ResonanceUnlockSuccess_Text",
            TextList: [{
                TextId: e.PropertyNodeDescribe,
                Params: e.PropertyNodeParam
            }],
            ClickFunction: () => {
                UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(4)
            }
        };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(e)
    }
    static ShowOuterSkillNodeLevelUpSuccessView(e, o) {
        e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e)
            .SkillId, o = ModelManager_1.ModelManager.RoleModel.GetUpgradeSkillIdIfUpgraded(e, o), o = 0 < o ?
            o : e, e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(o), o = {
                Title: "Text_ResonanceUnlockSuccess_Text",
                TextList: [{
                    TextId: e.SkillDescribe,
                    Params: e.SkillDetailNum
                }],
                ClickFunction: () => {
                    UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(4)
                }
            };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(o)
    }
    static ShowInnerSkillNodeLevelUpSuccessView(e, o, r) {
        var t = [],
            e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e)
            .SkillId,
            n = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e)
            .MaxSkillLevel,
            r = r ?? o + 1,
            l = ModelManager_1.ModelManager.RoleModel.GetRoleSkillEffect(e, o)
            ?.EffectDescList,
            a = ModelManager_1.ModelManager.RoleModel.GetRoleSkillEffect(e, r)
            ?.EffectDescList;
        if (l && a)
            for (let e = 0; e < l.length; e++) {
                var i = l[e],
                    _ = a[e],
                    M = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeNameByOneSkillEffect(i),
                    i = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(i),
                    _ = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(_);
                i !== _ && t.push({
                    Name: M,
                    ShowArrow: !0,
                    PreText: i,
                    CurText: _
                })
            }
        e = {
            LevelInfo: {
                PreUpgradeLv: o,
                UpgradeLv: r,
                FormatStringId: "Text_LevelShow_Text",
                IsMaxLevel: r === n
            },
            WiderScrollView: !0,
            AttributeInfo: t,
            ClickFunction: () => {
                UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(4)
            }
        };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(e)
    }
    static async RobotRolePropRequest(e) {
        var o = Protocol_1.Aki.Protocol.zfs.create(),
            e = (o.C5n = e, await Net_1.Net.CallAsync(18066, o));
        if (e)
            if (e.fMs === Protocol_1.Aki.Protocol.Q4n.KRs)
                for (const t of e.exs) {
                    var r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t.Q6n)
                        .GetAttributeData();
                    for (const n of t.bws) r.SetRoleBaseAttr(n.Z4n, n.e5n);
                    for (const l of t.Bws) r.SetRoleAddAttr(l.Z4n, l.e5n);
                    t.Qws && ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentPropData(t.Qws)
                } else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs,
                    17281)
    }
    static RoleSkinChangeRequest(o, r, t, n) {
        var e = Protocol_1.Aki.Protocol.Jg_.create();
        e.Q6n = o, e.Z7n = r, e.wIl = t, Net_1.Net.Call(21572, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16198) : (t && (e = ModelManager_1
                        .ModelManager.RoleSkinModel.GetRoleSkinData(r), ModelManager_1.ModelManager
                        .WeaponSkinModel.UpdateWeaponSkinData(o, e.GetSuitWeaponSkinId())),
                    ModelManager_1.ModelManager.RoleModel.UpdateRoleSkinInfo(o, r),
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                        "RoleSkinReplaceTip"), n(r, t), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnRoleSkinChange, o)))
        })
    }
    static RoleOperateSelfBgmRequest(o, r, t) {
        var e = new Protocol_1.Aki.Protocol.qWc;
        e.Q6n = o, e.Sps = r, Net_1.Net.Call(22114, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20541) : (ModelManager_1
                    .ModelManager.RoleModel.UpdateRoleBackgroundMusicEnabled(o, r), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnRoleBackgroundMusicEnabledChanged,
                        o, r), t?.()))
        })
    }
    static u9f(e, o, r = !0) {
        ModelManager_1.ModelManager.RoleModel.SetRoleBranch(e, o), ModelManager_1.ModelManager.RoleModel
            .AddRoleSkillBranchChangeRequestRecord(e), r && EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.OnRoleSkillBranchChanged, e)
    }
    static RequestRoleSkillBranchModify(o, r) {
        var e = Protocol_1.Aki.Protocol.M5f.create();
        e.Q6n = o, e.b5f = r, Net_1.Net.Call(17305, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17339) : (this.u9f(o, r, !0), e =
                    ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(r), e =
                    new LguiUtil_1.TableTextArgNew(e.Name), ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId(ConfigManager_1.ConfigManager.RoleConfig
                        .GetSkillBranchSwitchSuccessKey(), e), ModelManager_1.ModelManager.RoleModel
                    .IsInGamePlayRoleEdit && this.ModifyRoleSkillBranchInCurrentGamePlay(o, r, !1),
                    ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo() && (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Formation", 95, "[玩法技能分支] [匹配] 切换分支后同步匹配协议", [
                            "roleId", o
                        ], ["skillBranch", r]), e = ModelManager_1.ModelManager.EditBattleTeamModel
                        .GetOwnRoleConfigIdList[0], ControllerHolder_1.ControllerHolder
                        .InstanceDungeonEntranceController.MatchChangeRoleRequest(e)))
        })
    }
    static ModifyRoleSkillBranchInCurrentGamePlay(e, o, r = !0) {
        ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(e, o, ModelManager_1.ModelManager
            .RoleModel.RoleSkillBranchCacheType), r && (r = ConfigManager_1.ConfigManager.RoleConfig
            .GetSkillBranchConfigById(o), r = new LguiUtil_1.TableTextArgNew(r.Name), ControllerHolder_1
            .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SkillBranch_Change_Temporary_Text",
                r)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnRoleSkillBranchInGamePlayChanged, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation",
            95, "[玩法技能分支] 角色技能分支在当前玩法编队界面下发生变化", ["ID", e], ["技能分支", o])
    }
    static f30(e) {
        const r = ModelManager_1.ModelManager.RoleOrnamentModel,
            t = (r.UpdateOwnOrnament(e), []);
        e.forEach(e => {
                var o = {
                    IncId: 0,
                    ItemId: e
                };
                t.push([o, 1]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOrnamentUnlock,
                    e), r.SetOrnamentNewlyAcquired(e, !0)
            }), ControllerHolder_1.ControllerHolder.InventoryController.AddOrnamentItemData(e), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnAddOrnamentItemList, t), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("RoleOrnament", 97, "饰品解锁", ["ids", e])
    }
    static RequestChangeOrnamentRequest(e, o, r) {
        var e = ModelManager_1.ModelManager.RoleOrnamentModel.GetNormalizedOrnamentSkinId(e),
            t = Protocol_1.Aki.Protocol.hDC.create();
        t.eI_ = e, t.fDC = o, t.CDC = r, Net_1.Net.Call(23883, t, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19292) : (e = r ? RoleOrnamentDefine_1
                    .ORNAMENT_DRESS_TIPS : RoleOrnamentDefine_1.ORNAMENT_UNDRESS_TIPS,
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e))
        })
    }
    static CheckCanWearOrnamentAndShowTip() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(221);
        return e.HasTag(-1371021686) || e.HasTag(1996802261) ? (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInFight_Text"), !1) : e.HasTag(-
                1504358738) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "Text_ForbiddenActionInSwimming_Text"), !1) : e.HasTag(504239013) ? (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInClimbing_Text"), !1) : !e
            .HasTag(40422668) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "Text_ForbiddenActionMidair_Text"), !1)
    }
    static OpenOrnamentPreviewView(e, o) {
        e = {
            OrnamentId: e,
            SkinId: o
        };
        UiManager_1.UiManager.OpenView("RoleOrnamentShowView", e)
    }
    static SkipToRoleOrnamentViewByItemId(r, t = !0) {
        if (ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(r)) {
            let e = void 0,
                o = void 0;
            for (const a of ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(r)
                    .GetRoleSkinIds()) {
                var n = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(a)
                    .GetRoleId();
                if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(n) || n === ModelManager_1.ModelManager
                    .RoleModel.GetCurSelectMainRoleId()) {
                    var l = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(n);
                    if (l && a === l.GetRoleSkinId()) {
                        e = a, o = n;
                        break
                    }
                }
            }
            o && e && ModelManager_1.ModelManager.RoleModel.IsRoleOwned(o) ? this.OpenRoleOrnamentView(o, e, r,
                void 0, t) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "ConfirmBox_233_Content")
        }
    }
    static OpenRoleOrnamentView(e, o, r, t, n) {
        var l = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        l instanceof WeaponInstance_1.WeaponInstance && (e = {
            RoleId: e,
            TabViewName: "RoleOrnamentTabView",
            WeaponId: l.GetIncId(),
            NeedLoadRole: !0,
            OrnamentSkinId: o,
            OrnamentId: r,
            SkipOrnamentCameraBlend: n
        }, UiManager_1.UiManager.OpenView("SkinRootView", e, t))
    }
    static async RequestRoleDevelopConfig() {
        var e, o = Protocol_1.Aki.Protocol.imd.create(),
            o = (o.K7n = ModelManager_1.ModelManager.RoleDevelopModel.Version, await Net_1.Net.CallAsync(17287,
                o));
        if (o) return (e = o.Q4n) !== Protocol_1.Aki.Protocol.Q4n.KRs ? e === Protocol_1.Aki.Protocol.Q4n
            .Proto_ErrRoleDevConfigNoUpdate ? void 0 : void ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e, 15435) : void((e = o.Pb_) ? ModelManager_1
                .ModelManager.RoleDevelopModel.UpdateRoleDevConfig(e) : Log_1.Log.CheckError() && Log_1.Log
                .Error("RoleDev", 97, "RoleDevelopConfig Proto_Configs为空", ["response", o]))
    }
    static RequestUpdateDevelopTarget(e, o) {
        var r = Protocol_1.Aki.Protocol.IFd.create();
        r.Q6n = e, r.IWn = o, Net_1.Net.Call(24408, r, e => {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24408) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("RoleDev", 88, "RoleUpdateDevelopTarget请求无响应", ["response", e])
        })
    }
    static async RequestPlayerVoiceLanguage() {
        var e = new Protocol_1.Aki.Protocol.a9p,
            e = await Net_1.Net.CallAsync(20065, e);
        if (e.Q4n === RoleLangCustomDefine_1.ROLE_LANG_CUSTOM_NO_DATA_ERROR_CODE) await ModelManager_1
            .ModelManager.RoleLangCustomModel.UploadAllPlayerVoiceLanguage();
        else if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23859)) return !1;
        return ModelManager_1.ModelManager.RoleLangCustomModel.GetServerVoiceData(e.c9p), !0
    }
    static async RequestPlayerRoleVoiceSet(e) {
        var o = new Protocol_1.Aki.Protocol.l9p,
            e = (o.c9p = e, await Net_1.Net.CallAsync(22440, o));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27742)
    }
    static OpenRoleDevelopView(e) {
        e = {
            RoleId: e
        };
        UiManager_1.UiManager.OpenView("RoleDevelopRootView", e)
    }
    static OpenRoleDevelopSelectTargetView(e, o) {
        o = {
            RoleId: o,
            Source: e
        };
        UiManager_1.UiManager.OpenView("RoleDevelopSelectTargetView", o)
    }
    static LogRoleDevelopClick(e, o, r, t) {
        var n = new LogReportDefine_1.RoleDevLogEvent;
        n.i_role_id = e, n.i_role_type = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) ? 1 : 0, n
            .i_main_page = o, n.i_sub_page = r, n.i_type = t || 3, ControllerHolder_1.ControllerHolder
            .LogController.LogRoleDevPush(n)
    }
    static LogRoleDevelopSkillRecommendClick(e, o) {
        var r = new LogReportDefine_1.RoleDevelopSkillRecommendClickLogEvent;
        r.i_role_id = e, r.i_operation = o ? 1 : 0, ControllerHolder_1.ControllerHolder.LogReportController
            .LogReport(r)
    }
}
exports.RoleController = RoleController, (_a = RoleController)
    .F1o = () => {
        RoleController.OpenRoleMainView(0)
    }, RoleController.CanOpenView = e => {
        if (!ModelManager_1.ModelManager.FunctionModel.IsOpen(10001)) return !1;
        if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsById("PhantomFormationEnterRoleTip"), !1;
        var o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (2 === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(o) && !_a.GO_()) return !1;
        return !0
    }, RoleController.m30 = () => {
        var e = ModelManager_1.ModelManager.RoleOrnamentModel,
            o = (e.SetCommonItemFinished(), e.TakePendingOrnamentIdsForInit()),
            o = (void 0 !== o && ControllerHolder_1.ControllerHolder.InventoryController.InitOrnamentItemData(o), e
                .TakeAllPendingOrnamentUnlockBatches());
        for (const r of o) RoleController.f30(r)
    }, RoleController.xkt = () => {
        RoleController.SendRoleFavorListRequest(), RoleController.RequestRoleDevelopDependentData()
    }, RoleController.V1o = () => {
        for (const e of ModelManager_1.ModelManager.RoleModel.GetRoleIdList()) EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RedDotCreateRole, e)
    }, RoleController.H1o = () => {
        ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 10,
                "切换地图,重置进入试用角色状态"), ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.clear(), ModelManager_1
            .ModelManager.RoleModel.IsInRoleTrial = !1)
    }, RoleController.iZe = () => {
        var e, o, r, t = ModelManager_1.ModelManager.RoleModel.GetRoleMap(),
            n = ModelManager_1.ModelManager.RoleModel.GetRoleRobotMap();
        for ([, e] of t) ModelManager_1.ModelManager.PlayerInfoModel.IsPlayerId(e.GetRoleId()) || (o = e
        .GetRoleConfig(), o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(o.Name), e.SetRoleName(o));
        for ([, r] of n) {
            var l = r.GetRoleConfig(),
                l = ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(l.Name);
            r.SetName(l)
        }
    }, RoleController.IOd = e => {
        var o = e.Q6n,
            e = e.Z7n;
        ModelManager_1.ModelManager.RoleModel.UpdateRoleSkinInfo(o, e), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnRoleSkinChange, o)
    }, RoleController.pFC = e => {
        var o, r, e = e.gDC;
        e && (o = e.cDC, r = e.dDC, e = e.$Ip, ModelManager_1.ModelManager.RoleOrnamentModel.UpdateOwnOrnament(o),
            ModelManager_1.ModelManager.RoleOrnamentModel.UpdateWearOrnament(r), ModelManager_1.ModelManager
            .RoleOrnamentModel.UpdateNewlyAddedOrnament(e), ModelManager_1.ModelManager.RoleOrnamentModel
            .GetIsCommonItemFinished() ? ControllerHolder_1.ControllerHolder.InventoryController
            .InitOrnamentItemData(o) : ModelManager_1.ModelManager.RoleOrnamentModel.SetPendingOrnamentIdsForInit(
            o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RoleOrnament", 97, "饰品数据全量更新", ["拥有饰品", o], ["穿戴饰品", r])
    }, RoleController.vFC = e => {
        e = e.cDC;
        ModelManager_1.ModelManager.RoleOrnamentModel.GetIsCommonItemFinished() ? RoleController.f30(e) : ModelManager_1
            .ModelManager.RoleOrnamentModel.AddPendingOrnamentUnlockBatch(e)
    }, RoleController.yFC = e => {
        e = e.dDC;
        ModelManager_1.ModelManager.RoleOrnamentModel.UpdateWearOrnament(e), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnOrnamentChange), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament",
            97, "饰品穿戴更新", ["infos", e])
    }, RoleController.QXp = e => {
        var o = MathUtils_1.MathUtils.LongToNumber(e.F4n);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "实体饰品变更", ["entityId", o], ["ornamentIds", e._DC
            ?.uDC
        ]);
        o = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(o))
            ?.Entity?.GetComponent(348);
        o && o.OnEntityDressOrnamentChangeNotify(e)
    }, RoleController.X4p = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "共鸣者培养目标更新", ["RoleId", e.Q6n]);
        var o, e = e.Q6n,
            r = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
        0 !== e && r !== e ? (o = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(e)) ?
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoleProject_Tips14", o
                .GetDevelopRoleData()
                .GetName()) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "RoleProject_Tips11") : 0 === e && 0 !== r && ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("RoleProject_Tips15"), ModelManager_1.ModelManager
            .RoleDevelopModel.UpdateDevTargetRoleId(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RoleDevTargetRoleIdChange)
    }, RoleController.Y4p = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "共鸣者培养配置更新");
        e = e.Pb_;
        e ? ModelManager_1.ModelManager.RoleDevelopModel.UpdateRoleDevConfig(e) : Log_1.Log.CheckError() && Log_1.Log
            .Error("RoleDev", 97, "RoleDevelopConfigUpdateNotify Proto_Configs为空")
    }, RoleController.CanOpenRoleDevelopView = e => !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10097);
//# sourceMappingURL=RoleController.js.map
