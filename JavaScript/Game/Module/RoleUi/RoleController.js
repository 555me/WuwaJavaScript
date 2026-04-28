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
    RoleOrnamentDefine_1 = require("../Ornament/RoleOrnamentDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    UiRoleUtils_1 = require("../UiComponent/UiRoleUtils"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    WeaponInstance_1 = require("../Weapon/WeaponInstance"),
    RoleLevelUpSuccessController_1 = require("./RoleLevel/RoleLevelUpSuccessController");
class RoleController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return InputManager_1.InputManager.RegisterOpenViewFunc("RoleRootView", RoleController.F1o), !0
    }
    static GO_() {
        return !!ModelManager_1.ModelManager.TowerModel.CheckInTower() || !!(ModelManager_1.ModelManager.BossRushModel?.CheckInBossRush() || ModelManager_1.ModelManager.ShipTowerModel?.CheckInBattleShipTower() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling())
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
        t.Init(r, o, e.OpenTabView, e.Source), t.TeamPositionType = n, UiManager_1.UiManager.OpenView("RoleRootView", t, e.FinishCallback)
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
    static CloseAndOpenRoleMainView(e, o, r = 0, t = [], n = void 0, a) {
        o = ModelManager_1.ModelManager.RoleModel.GetRoleViewAgent(o);
        o.Init(t, r, n), UiManager_1.UiManager.CloseAndOpenView(e, "RoleRootView", o, a)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("RoleRootView", RoleController.CanOpenView, "RoleController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoleRootView", RoleController.CanOpenView)
    }
    static CheckCharacterInBattleTag(e = !1) {
        var o = Global_1.Global.BaseCharacter;
        return !(e && this.$rp() || !o) && o.CharacterActorComponent.Entity.CheckGetComponent(220).HasTag(1996802261)
    }
    static $rp() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("IgnoreInBattleTagInstSubTypeList") ?? [],
            o = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 95, "检查无视战斗状态的副本列表", ["ignoreList", e], ["id", o]), 0 === o || !(!(o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(o)) || !e.includes(o.InstSubType))
    }
    static CheckCharacterInBattleTagAndShowTips(e = !1) {
        return !!RoleController.CheckCharacterInBattleTag(e) && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("ForbiddenActionInFight"), !0)
    }
    static OnSelectedRoleChange(e, o) {
        var r = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        this.RefreshUiSceneRoleActor(r, e, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectedRoleChanged)
    }
    static SetRoleMorphType(e, o) {
        e = e.Model?.GetComponent(17);
        e && e.SetMorphType(o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleMorphTypeChanged)
    }
    static async RefreshUiSceneRoleActorAsync(e, o, r, t = void 0) {
        const n = new CustomPromise_1.CustomPromise;
        this.RefreshUiSceneRoleActor(e, o, r, () => {
            t?.(), n.SetResult()
        }), await n.Promise
    }
    static RefreshUiSceneRoleActor(e, o, r, t = void 0) {
        var n = e.Model?.CheckGetComponent(13);
        n?.RoleDataId === o && n?.RoleSkinId === r || ((e.Model?.CheckGetComponent(15))?.LoadModelByRoleDataId(o, r, !0, () => {
            t?.(), UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(e)
        }), UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1) && UiSceneManager_1.UiSceneManager.AddUiShowRoomShowActor(e, !0))
    }
    static OnSelectedRoleChangeByConfig(e, o, r = void 0) {
        this.RefreshUiSceneRoleActorByConfigId(e, o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectedRoleChanged)
    }
    static RefreshUiSceneRoleActorByConfigId(e, o, r = void 0) {
        const t = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        (t.Model?.CheckGetComponent(13))?.RoleConfigId !== e && ((t.Model?.CheckGetComponent(15))?.LoadModelByRoleConfigId(e, o, !0, () => {
            r?.(), UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(t)
        }), UiSceneManager_1.UiSceneManager.AddUiShowRoomShowActor(t, !0))
    }
    static async LoadUiSceneRoleActorByConfigIdAsync(e, o, r) {
        const t = new CustomPromise_1.CustomPromise;
        e = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(e);
        return (e.Model?.CheckGetComponent(15))?.LoadModelByRoleConfigId(o, r, !0, () => {
            t.SetResult(void 0)
        }), await t.Promise, e
    }
    static ShowUiSceneActorAndShadow(e) {
        var o = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()?.Model,
            o = (o && UiModelUtil_1.UiModelUtil.SetVisible(o, !0), UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1));
        o && o.SetActorHiddenInGame(!e)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RedDotStart, RoleController.V1o), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleController.xkt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, RoleController.H1o), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, RoleController.iZe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RedDotStart, RoleController.V1o), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, RoleController.xkt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, RoleController.H1o), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, RoleController.iZe)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(22031, e => {
            ModelManager_1.ModelManager.RoleModel.UpdateRoleInfoByServerData(e.Y7n)
        }), Net_1.Net.Register(22752, e => {
            ModelManager_1.ModelManager.RoleModel.RoleAttrUpdate(e.Q6n, e.bws, e.Bws)
        }), Net_1.Net.Register(29787, e => {
            var o = e.RUs.Q6n;
            ModelManager_1.ModelManager.RoleModel.UpdateRoleInfo(e.RUs), ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleDataItem, o), ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PersonalDataItem, o), ModelManager_1.ModelManager.PersonalModel.SetPersonalTipState(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleSelectionListUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveRole, o)
        }), Net_1.Net.Register(24770, e => {
            ModelManager_1.ModelManager.RoleModel.RoleLevelUp(e.Q6n, e.U8n, e.F6n)
        }), Net_1.Net.Register(25828, e => {
            void 0 !== e && ModelManager_1.ModelManager.RoleModel.RoleResonanceLockFinish(e)
        }), Net_1.Net.Register(25376, e => {
            void 0 !== e && ModelManager_1.ModelManager.RoleModel.RoleSkillLevelUp(e.Q6n, e.ixs)
        }), Net_1.Net.Register(17547, e => {
            e && ModelManager_1.ModelManager.RoleModel.RoleNameUpdate(e.Q6n, e.H8n)
        }), Net_1.Net.Register(28044, e => {
            !e.X41 || ModelManager_1.ModelManager.RoleModel.IsInRoleTrial || ModelManager_1.ModelManager.PlotModel.InSeamlessFormation || ModelManager_1.ModelManager.PlotModel.InDigitalScreen || !ModelManager_1.ModelManager.GameModeModel.WorldDone || ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleAdd"), ModelManager_1.ModelManager.TeleportModel.SetAllowTeleportByUi(e.xb_, "TrialRole"), ControllerHolder_1.ControllerHolder.InstanceDungeonController.UpdateTrialRoleDungeonWhiteList(e.Ub_), ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.clear();
            for (const o of e.C5n) ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.add(o);
            !ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && 0 < ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.size && (ModelManager_1.ModelManager.RoleModel.IsInRoleTrial = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Role", 10, "进入角色试用状态")
        }), Net_1.Net.Register(28515, e => {
            e.X41 && ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && !ModelManager_1.ModelManager.PlotModel.InSeamlessFormation && !ModelManager_1.ModelManager.PlotModel.InDigitalScreen && ModelManager_1.ModelManager.GameModeModel.WorldDone && ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDetach"), ModelManager_1.ModelManager.TeleportModel.SetAllowTeleportByUi(e.xb_, "TrialRole"), ControllerHolder_1.ControllerHolder.InstanceDungeonController.UpdateTrialRoleDungeonWhiteList(e.Ub_), ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.clear();
            for (const o of e.C5n) ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.add(o);
            ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.size <= 0 && (ModelManager_1.ModelManager.RoleModel.IsInRoleTrial = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Role", 10, "角色试用状态结束")
        }), Net_1.Net.Register(16590, e => {
            e && ModelManager_1.ModelManager.RoleModel.UpdateRoleSkillNodeData(e.Q6n, e.dxs)
        }), Net_1.Net.Register(19965, e => {
            if (e) {
                var o = new Map,
                    r = e.zPs;
                for (const n of Object.keys(r)) {
                    var t = Number(n);
                    o.set(t, r[t])
                }
                ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorCondition(o), ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorData(e.JPs)
            }
        }), Net_1.Net.Register(29854, e => {
            e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorDataSingle(e.ZPs)
        }), Net_1.Net.Register(15643, e => {
            e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddFavorItem, [{
                IncId: 0,
                ItemId: e.L8n
            }, e.m9n])
        }), Net_1.Net.Register(29125, e => {
            if (e) {
                var o = new Map,
                    r = e.zPs;
                for (const n of Object.keys(r)) {
                    var t = Number(n);
                    o.set(t, r[t])
                }
                ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorCondition(o)
            }
        }), Net_1.Net.Register(25621, e => {
            e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorNewCanUnLockId(e)
        }), Net_1.Net.Register(17314, e => {
            e && ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorLevelAndExp(e)
        }), Net_1.Net.Register(27078, this.IOd), Net_1.Net.Register(20061, e => {
            for (const o of e.T5f) this.u9f(o.Q6n, o.b5f, !1)
        }), Net_1.Net.Register(28711, e => {
            for (const o of e.T5f) this.u9f(o.Q6n, o.b5f)
        }), Net_1.Net.Register(29288, this.XBC), Net_1.Net.Register(18954, this.YBC), Net_1.Net.Register(22499, this.vpp), Net_1.Net.Register(19174, this.zBC)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(22031), Net_1.Net.UnRegister(22752), Net_1.Net.UnRegister(29787), Net_1.Net.UnRegister(24770), Net_1.Net.UnRegister(25828), Net_1.Net.UnRegister(25376), Net_1.Net.UnRegister(17547), Net_1.Net.UnRegister(28044), Net_1.Net.UnRegister(28515), Net_1.Net.UnRegister(16590), Net_1.Net.UnRegister(19965), Net_1.Net.UnRegister(29854), Net_1.Net.UnRegister(15643), Net_1.Net.UnRegister(25621), Net_1.Net.UnRegister(17314), Net_1.Net.UnRegister(27078), Net_1.Net.UnRegister(20061), Net_1.Net.UnRegister(28711), Net_1.Net.UnRegister(29288), Net_1.Net.UnRegister(18954), Net_1.Net.UnRegister(22499), Net_1.Net.UnRegister(19174)
    }
    static IsInRoleTrial() {
        return ModelManager_1.ModelManager.RoleModel.IsInRoleTrial
    }
    static SendPbUpLevelRoleRequest(e, o, r) {
        var t;
        !o || o.length <= 0 || ((t = Protocol_1.Aki.Protocol.K_s.create()).Q6n = e, t.O9n = o, Net_1.Net.Call(21664, t, e => {
            e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.RoleModel.RoleLevelUpReceiveItem(e._vs), ModelManager_1.ModelManager.RoleModel.RoleLevelUp(e.Q6n, e.U8n, e.F6n), r()) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 27676))
        }))
    }
    static SendPbOverRoleRequest(e) {
        var o = Protocol_1.Aki.Protocol.X_s.create();
        o.Q6n = e, Net_1.Net.Call(24459, o, e => {
            e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel.RoleBreakUp(e.Q6n, e.txs) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 19902))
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
                Net_1.Net.Call(26536, e, e => {
                    e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (this.ShowSkillTreeLevelUpSuccessView(r, n, o), ModelManager_1.ModelManager.RoleModel.RoleSkillLevelUp(e.Q6n, e.ixs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillTreeNodeLevelUp, r)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 25401))
                })
            }
        }
    }
    static SendResonanceUnlockRequest(e) {
        if (!RoleController.CheckCharacterInBattleTagAndShowTips()) {
            const t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
            var o;
            t.IsTrialRole() || ((o = Protocol_1.Aki.Protocol.Ius.create()).Q6n = e, Net_1.Net.Call(20307, o, e => {
                var o, r;
                e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (t.GetResonanceData().SetResonantChainGroupIndex(e.mxs), o = e.mxs - 1, r = {
                    Title: "Text_ResonanceUnlockSuccess_Text",
                    TextList: [{
                        TextId: (r = ModelManager_1.ModelManager.RoleModel.GetRoleResonanceConfigList(t))[o].AttributesDescription,
                        Params: r[o].AttributesDescriptionParams
                    }],
                    ClickFunction: () => {
                        UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(7)
                    }
                }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateRoleResonanceDetailView)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 24564))
            }))
        }
    }
    static SendRoleSkillViewRequest(e, o, r) {
        ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e) || ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        var t = ModelManager_1.ModelManager.RoleModel.GetCurRoleSkillViewDataLocal(e, o),
            e = ModelManager_1.ModelManager.RoleModel.GetNextRoleSkillViewDataLocal(e, o);
        ModelManager_1.ModelManager.RoleModel.UpdateRoleSkillViewData(t, e, o), r?.()
    }
    static OpenTeamRoleSelectView(e) {
        UiManager_1.UiManager.OpenView("TeamRoleSelectView", e)
    }
    static PlayRoleMontage(e, o = !1, r = !1, t = !1) {
        (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()?.Model?.CheckGetComponent(18))?.SetState(e, o, r, t)
    }
    static SendRoleActivateSkillRequest(o, r) {
        var e;
        RoleController.CheckCharacterInBattleTagAndShowTips() || ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(o).IsTrialRole() || ((e = Protocol_1.Aki.Protocol.Sus.create()).Q6n = o, e.qHn = r, Net_1.Net.Call(19674, e, e => {
            e && (e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (this.ShowSkillTreeLevelUpSuccessView(r, 0, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillTreeNodeActive, r)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 19247))
        }))
    }
    static SendRoleFavorListRequest() {
        var e = Protocol_1.Aki.Protocol.Uts.create();
        Net_1.Net.Call(24422, e, e => {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorData(e.JPs) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 28201))
        })
    }
    static async SendRoleFavorListRequestAsync() {
        var e = Protocol_1.Aki.Protocol.Uts.create();
        const o = new CustomPromise_1.CustomPromise;
        Net_1.Net.Call(24422, e, e => {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoleModel.UpdateRoleFavorData(e.JPs) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 28201)), o.SetResult()
        }, UiDefine_1.UI_REQUEST_TIMEOUT), await o.Promise
    }
    static SendRoleFavorUnLockRequest(e, r, o) {
        var t = Protocol_1.Aki.Protocol.kts.create();
        t.H9n = e, t.Q6n = r, t.F7n = o, Net_1.Net.Call(26984, t, e => {
            var o;
            e && (o = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.Q6n).GetFavorData(), e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? o.UpdateUnlockId(e.H9n, r, e.F7n) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 27671))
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
                    var a = n.GetAllSkillLevel(),
                        l = a.length;
                    for (let e = 0; e < l; e++)
                        if (o <= a[e]) return !0
                }
            }
        }
        return !1
    }
    static ShowSkillTreeLevelUpSuccessView(e, o, r) {
        switch (ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e).NodeType) {
            case 4:
                this.ShowAttributeNodeLevelUpSuccessView(e);
                break;
            case 3:
                this.ShowOuterSkillNodeLevelUpSuccessView(e, r);
                break;
            case 1:
            case 2:
                this.ShowInnerSkillNodeLevelUpSuccessView(e, o)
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
        e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e).SkillId, o = ModelManager_1.ModelManager.RoleModel.GetUpgradeSkillIdIfUpgraded(e, o), o = 0 < o ? o : e, e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(o), o = {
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
    static ShowInnerSkillNodeLevelUpSuccessView(e, o) {
        var r = [],
            t = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetSkillEffect()?.EffectDescList,
            n = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetNextLevelSkillEffect()?.EffectDescList;
        for (let e = 0; e < t.length; e++) {
            var a = t[e],
                l = n[e],
                i = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeNameByOneSkillEffect(a),
                a = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(a),
                l = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(l);
            a !== l && r.push({
                Name: i,
                ShowArrow: !0,
                PreText: a,
                CurText: l
            })
        }
        var e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e).SkillId,
            _ = o + 1,
            o = {
                LevelInfo: {
                    PreUpgradeLv: o,
                    UpgradeLv: _,
                    FormatStringId: "Text_LevelShow_Text",
                    IsMaxLevel: _ === ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e).MaxSkillLevel
                },
                WiderScrollView: !0,
                AttributeInfo: r,
                ClickFunction: () => {
                    UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(4)
                }
            };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(o)
    }
    static async RobotRolePropRequest(e) {
        var o = Protocol_1.Aki.Protocol.zfs.create(),
            e = (o.C5n = e, await Net_1.Net.CallAsync(18689, o));
        if (e)
            if (e.fMs === Protocol_1.Aki.Protocol.Q4n.KRs)
                for (const t of e.exs) {
                    var r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t.Q6n).GetAttributeData();
                    for (const n of t.bws) r.SetRoleBaseAttr(n.Z4n, n.e5n);
                    for (const a of t.Bws) r.SetRoleAddAttr(a.Z4n, a.e5n);
                    t.Qws && ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentPropData(t.Qws)
                } else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs, 21742)
    }
    static RoleSkinChangeRequest(o, r, t, n) {
        var e = Protocol_1.Aki.Protocol.Jg_.create();
        e.Q6n = o, e.Z7n = r, e.wIl = t, Net_1.Net.Call(22811, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25479) : (t && (e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(r), ModelManager_1.ModelManager.WeaponSkinModel.UpdateWeaponSkinData(o, e.GetSuitWeaponSkinId())), ModelManager_1.ModelManager.RoleModel.UpdateRoleSkinInfo(o, r), ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("RoleSkinReplaceTip"), n(r, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkinChange, o)))
        })
    }
    static RoleOperateSelfBgmRequest(o, r, t) {
        var e = new Protocol_1.Aki.Protocol.qWc;
        e.Q6n = o, e.Sps = r, Net_1.Net.Call(26632, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23828) : (ModelManager_1.ModelManager.RoleModel.UpdateRoleBackgroundMusicEnabled(o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleBackgroundMusicEnabledChanged, o, r), t?.()))
        })
    }
    static u9f(e, o, r = !0) {
        ModelManager_1.ModelManager.RoleModel.SetRoleBranch(e, o), ModelManager_1.ModelManager.RoleModel.AddRoleSkillBranchChangeRequestRecord(e), r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkillBranchChanged, e)
    }
    static RequestRoleSkillBranchModify(o, r) {
        var e = Protocol_1.Aki.Protocol.M5f.create();
        e.Q6n = o, e.b5f = r, Net_1.Net.Call(26040, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25292) : (this.u9f(o, r, !0), e = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(r), e = new LguiUtil_1.TableTextArgNew(e.Name), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchSwitchSuccessKey(), e), ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit && this.ModifyRoleSkillBranchInCurrentGamePlay(o, r, !1), ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "[玩法技能分支] [匹配] 切换分支后同步匹配协议", ["roleId", o], ["skillBranch", r]), e = ModelManager_1.ModelManager.EditBattleTeamModel.GetOwnRoleConfigIdList[0], ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.MatchChangeRoleRequest(e)))
        })
    }
    static ModifyRoleSkillBranchInCurrentGamePlay(e, o, r = !0) {
        ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(e, o, ModelManager_1.ModelManager.RoleModel.RoleSkillBranchCacheType), r && (r = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(o), r = new LguiUtil_1.TableTextArgNew(r.Name), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SkillBranch_Change_Temporary_Text", r)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "[玩法技能分支] 角色技能分支在当前玩法编队界面下发生变化", ["ID", e], ["技能分支", o])
    }
    static RequestChangeOrnamentRequest(e, o, r) {
        var e = ModelManager_1.ModelManager.RoleOrnamentModel.GetNormalizedOrnamentSkinId(e),
            t = Protocol_1.Aki.Protocol.cbC.create();
        t.eI_ = e, t.ybC = o, t.SbC = r, Net_1.Net.Call(28127, t, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22595) : (e = r ? RoleOrnamentDefine_1.ORNAMENT_DRESS_TIPS : RoleOrnamentDefine_1.ORNAMENT_UNDRESS_TIPS, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e))
        })
    }
    static CheckCanWearOrnamentAndShowTip() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(220);
        return e.HasTag(-1371021686) || e.HasTag(1996802261) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInFight_Text"), !1) : e.HasTag(-1504358738) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInSwimming_Text"), !1) : e.HasTag(504239013) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInClimbing_Text"), !1) : !e.HasTag(40422668) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionMidair_Text"), !1)
    }
    static OpenOrnamentPreviewView(e, o) {
        e = {
            OrnamentId: e,
            SkinId: o
        };
        UiManager_1.UiManager.OpenView("RoleOrnamentShowView", e)
    }
    static SkipToRoleOrnamentViewByItemId(r) {
        if (ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(r)) {
            let e = void 0,
                o = void 0;
            for (const a of ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(r).GetRoleSkinIds()) {
                var t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(a).GetRoleId();
                if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(t) || t === ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId()) {
                    var n = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
                    if (n && a === n.GetRoleSkinId()) {
                        e = a, o = t;
                        break
                    }
                }
            }
            o && e && ModelManager_1.ModelManager.RoleModel.IsRoleOwned(o) ? this.OpenRoleOrnamentView(o, e, r) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConfirmBox_233_Content")
        }
    }
    static OpenRoleOrnamentView(e, o, r, t) {
        var n = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        n instanceof WeaponInstance_1.WeaponInstance && (e = {
            RoleId: e,
            TabViewName: "RoleOrnamentTabView",
            WeaponId: n.GetIncId(),
            NeedLoadRole: !0,
            OrnamentSkinId: o,
            OrnamentId: r
        }, UiManager_1.UiManager.OpenView("SkinRootView", e, t))
    }
}
exports.RoleController = RoleController, (_a = RoleController).F1o = () => {
    RoleController.OpenRoleMainView(0)
}, RoleController.CanOpenView = e => {
    if (!ModelManager_1.ModelManager.FunctionModel.IsOpen(10001)) return !1;
    if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhantomFormationEnterRoleTip"), !1;
    var o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
    if (2 === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(o) && !_a.GO_()) return !1;
    return !0
}, RoleController.xkt = () => {
    RoleController.SendRoleFavorListRequest()
}, RoleController.V1o = () => {
    for (const e of ModelManager_1.ModelManager.RoleModel.GetRoleIdList()) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotCreateRole, e)
}, RoleController.H1o = () => {
    ModelManager_1.ModelManager.RoleModel.IsInRoleTrial && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 10, "切换地图,重置进入试用角色状态"), ModelManager_1.ModelManager.RoleModel.RoleTrialIdList.clear(), ModelManager_1.ModelManager.RoleModel.IsInRoleTrial = !1)
}, RoleController.iZe = () => {
    var e, o, r, t = ModelManager_1.ModelManager.RoleModel.GetRoleMap(),
        n = ModelManager_1.ModelManager.RoleModel.GetRoleRobotMap();
    for ([, e] of t) ModelManager_1.ModelManager.PlayerInfoModel.IsPlayerId(e.GetRoleId()) || (o = e.GetRoleConfig(), o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(o.Name), e.SetRoleName(o));
    for ([, r] of n) {
        var a = r.GetRoleConfig(),
            a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(a.Name);
        r.SetName(a)
    }
}, RoleController.IOd = e => {
    var o = e.Q6n,
        e = e.Z7n;
    ModelManager_1.ModelManager.RoleModel.UpdateRoleSkinInfo(o, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkinChange, o)
}, RoleController.XBC = e => {
    var o, r, e = e.vbC;
    e && (o = e.fbC, r = e.CbC, e = e.t_p, ModelManager_1.ModelManager.RoleOrnamentModel.UpdateOwnOrnament(o), ModelManager_1.ModelManager.RoleOrnamentModel.UpdateWearOrnament(r), ModelManager_1.ModelManager.RoleOrnamentModel.UpdateNewlyAddedOrnament(e), ControllerHolder_1.ControllerHolder.InventoryController.InitOrnamentItemData(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RoleOrnament", 97, "饰品数据全量更新", ["拥有饰品", o], ["穿戴饰品", r])
}, RoleController.YBC = e => {
    e = e.fbC;
    const r = ModelManager_1.ModelManager.RoleOrnamentModel,
        t = (r.UpdateOwnOrnament(e), []);
    e.forEach(e => {
        var o = {
            IncId: 0,
            ItemId: e
        };
        t.push([o, 1]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOrnamentUnlock, e), r.SetOrnamentNewlyAcquired(e, !0)
    }), ControllerHolder_1.ControllerHolder.InventoryController.AddOrnamentItemData(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddOrnamentItemList, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "饰品解锁", ["ids", e])
}, RoleController.zBC = e => {
    e = e.CbC;
    ModelManager_1.ModelManager.RoleOrnamentModel.UpdateWearOrnament(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOrnamentChange), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "饰品穿戴更新", ["infos", e])
}, RoleController.vpp = e => {
    var o = MathUtils_1.MathUtils.LongToNumber(e.F4n);
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "实体饰品变更", ["entityId", o], ["ornamentIds", e.mbC?.gbC]);
    o = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(o))?.Entity?.GetComponent(343);
    o && o.OnEntityDressOrnamentChangeNotify(e)
};
//# sourceMappingURL=RoleController.js.map