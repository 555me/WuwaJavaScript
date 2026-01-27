"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationDataController = exports.isBattleMulti = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterBuffIds_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds");

function isBattleMulti() {
    return 1 < (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerSize() : ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer().length)
}
exports.isBattleMulti = isBattleMulti;
class FormationDataController extends ControllerBase_1.ControllerBase {
    static get Model() {
        return ModelManager_1.ModelManager.FormationDataModel
    }
    static OnInit() {
        return Net_1.Net.Register(25249, FormationDataController.BHa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.Nom), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeModeFinish, this.Nom), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Nom), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshOnlineTeamList, this.Nom), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(25249), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.Nom), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeModeFinish, this.Nom), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Nom), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshOnlineTeamList, this.Nom), !0
    }
    static OnTick(t) {
        this.RefreshFightState(), this.Model?.RefreshOnLandPosition()
    }
    static OnLeaveLevel() {
        return this.NotifyInFight(!1), !0
    }
    static OnChangeMode() {
        return this.NotifyInFight(!1), !0
    }
    static get GlobalIsInFight() {
        return this.wK
    }
    static set GlobalIsInFight(t) {
        this.wK = t
    }
    static SetTimeDilation(t) {
        for (const e of this.ebe.values()) e.IsInit && e.SetTimeDilation(t)
    }
    static RegisterPlayerEntity(t, e) {
        this.ebe.set(t, e), ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === t && this.Wea()
    }
    static UnRegisterPlayerEntity(t) {
        this.ebe.delete(t)
    }
    static GetPlayerEntity(t) {
        return this.ebe.get(t)
    }
    static RefreshPlayerEntities() {
        this.ebe.clear()
    }
    static IsPlayerExist(t) {
        return this.ebe.has(t)
    }
    static MarkAggroDirty() {
        this.tbe = !0
    }
    static RefreshFightState() {
        if (this.tbe) {
            this.tbe = !1;
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(184)?.GetAggroSet();
            const a = this.Model.PlayerAggroSet;
            this.ibe.length = 0, this.bie.length = 0, t?.forEach(t => {
                a.has(t) || this.ibe.push(t)
            });
            for (const o of a.values()) t?.has(o) || this.bie.push(o);
            for (const i of this.ibe) this.Model.PlayerAggroSet.add(i);
            for (const n of this.bie) this.Model.PlayerAggroSet.delete(n);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAggroAdd, this.ibe);
            for (const s of this.ibe) {
                var e, r = EntitySystem_1.EntitySystem.Get(s)?.GetComponent(0);
                r && (!(e = r.GetBaseInfo()) || 3 !== (e = e.Category.MonsterMatchType) && 2 !== e || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBossFight, s), e = r.GetPbEntityInitData()?.BlueprintType) && !StringUtils_1.StringUtils.IsBlank(e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEntityFightByBpType, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAggroRemoved, this.bie)
        }
    }
    static NotifyInFight(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 24, "NotifyInFight: " + t), t && ResourceSystem_1.ResourceSystem.ResetLoadMode(GlobalData_1.GlobalData.World, !0), FormationDataController.wK !== t && (FormationDataController.wK = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBattleStateChanged, t))
    }
    static AddPlayerTag(t, e) {
        var r = this.GetPlayerEntity(t)?.GetComponent(210);
        r ? r?.AddTag(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 19, "找不到对应的PlayerTag组件", ["PlayerId", t])
    }
    static RemovePlayerTag(t, e) {
        var r = this.GetPlayerEntity(t)?.GetComponent(210);
        r ? r?.RemoveTag(e) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 19, "找不到对应的PlayerTag组件", ["PlayerId", t], ["tagId", e])
    }
    static GetPlayerTagCount(t, e) {
        var r = this.GetPlayerEntity(t)?.GetComponent(210);
        return r ? r?.GetTagCount(e) ?? 0 : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 19, "找不到对应的PlayerTag组件", ["PlayerId", t]), 0)
    }
    static HasPlayerTag(t, e, r = !1) {
        var a = this.GetPlayerEntity(t)?.GetComponent(210);
        return a ? r && a?.TagContainerHasTag(e) || a?.HasTag(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 19, "找不到对应的PlayerTag组件", ["PlayerId", t]), !1)
    }
    static SetKeyboardLockEnemyMode(t) {
        ModelManager_1.ModelManager.FormationDataModel.KeyboardLockEnemyMode = t, this.Wea()
    }
    static SetGamepadLockEnemyMode(t) {
        ModelManager_1.ModelManager.FormationDataModel.GamepadLockEnemyMode = t, this.Wea()
    }
    static Wea() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (this.IsPlayerExist(e)) {
            var r = ModelManager_1.ModelManager.FormationDataModel;
            let t = r.KeyboardLockEnemyMode;
            Info_1.Info.IsInGamepad() && (t = r.GamepadLockEnemyMode);
            var a = -2091266968;
            switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 17, "刷新索敌模式Tag", ["lockEnemyMode", t]), t) {
                case 0:
                    this.HasPlayerTag(e, a, !0) && this.RemovePlayerTag(e, a);
                    break;
                case 1:
                    this.HasPlayerTag(e, a, !0) || this.AddPlayerTag(e, a)
            }
        }
    }
}
exports.FormationDataController = FormationDataController, (_a = FormationDataController).lqt = (t, e) => {
    _a.Wea()
}, FormationDataController.ebe = new Map, FormationDataController.BHa = t => {
    var e = t.W5n,
        r = _a.GetPlayerEntity(e)?.GetComponent(237);
    r ? r.UpdatePlayerFollowers(t.OI_) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 48, "找不到对应的PlayerFollower组件", ["PlayerId", e])
}, FormationDataController.ibe = [], FormationDataController.bie = [], FormationDataController.tbe = !1, FormationDataController.wK = !1, FormationDataController.Nom = () => {
    var t, e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
        e = _a.GetPlayerEntity(e)?.GetComponent(209);
    e && (t = CharacterBuffIds_1.buffId.MultiBuff, ModelManager_1.ModelManager.GameModeModel.IsMulti ? e.HasBuff(t) || e.AddBuff(t, {
        InstigatorId: e.CreatureDataId,
        Reason: "OnRefreshMultiTag"
    }) : e.HasBuff(t) && e.RemoveBuff(t, -1, "OnRefreshMultiTag"), t = CharacterBuffIds_1.buffId.BattleMultiBuff, isBattleMulti() ? e.HasBuff(t) || e.AddBuff(t, {
        InstigatorId: e.CreatureDataId,
        Reason: "OnRefreshMultiTag"
    }) : e.HasBuff(t) && e.RemoveBuff(t, -1, "OnRefreshMultiTag"))
};
//# sourceMappingURL=FormationDataController.js.map