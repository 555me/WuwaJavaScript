"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LawlessZoneAlertAreaLogic = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
LawlessZoneAlertAreaDefine_1 = require("../LawlessZoneAlertAreaDefine");
class LawlessZoneAlertAreaLogic
{
    constructor()
    {
        this.Type = "LawlessZone";
        this.$US = 0;
        this.dbS = new Map;
        this.C6c = void 0;
        this.nlt = 0;
        this.mbS = !1;
        this.gbS = () =>
        {
            this.fbS()
        };
        this.CbS = (e, t) =>
        {
            e === LawlessZoneAlertAreaDefine_1.lawLessZoneStealthTagId && this.pbS(t)
        }
    }
    Initialize()
    {
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("InfoDisplay_AreaWarning"), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.gbS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.gbS);
        this.fbS()
    }
    OnAlertAreaEnableChanged(e, t)
    {}
    OnAlertAreaUiEnableChanged(e, t)
    {}
    OnAlertAreaUiVisibleChanged(i, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[无法地带区域警戒] 区域警戒显隐变化", ["areaId", i], ["visible", e]), e ? this.$US !== i && (0 !== this.$US && this.HandleCloseViewOperation(i); this.$US = i; this.dbS.set(i,
        {
            ViewId: void 0,
            PreOperation: 0
        }), UiManager_1.UiManager.OpenView("LawlessZoneAlertView", i, (e, t) =>
        {
            e && this.HandleOpenViewOperation(i, t)
        })) : this.$US === i && (this.$US = 0; this.HandleCloseViewOperation(i))
    }
    Clear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.gbS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.gbS);
        this.pbS(!1);
        this.vbS(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ResetLawlessZoneEntityAlert);
        for (const e of this.dbS.keys()) this.HandleCloseViewOperation(e);
        this.dbS.clear();
        this.$US = 0
    }
    fbS()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        t = e?.Id ?? 0;
        e = e?.GetComponent(229);
        t === this.nlt && this.C6c || (this.vbS(); this.nlt = t; this.C6c = e?.ListenForTagAddOrRemove(LawlessZoneAlertAreaDefine_1.lawLessZoneStealthTagId; this.CbS));
        this.pbS(e?.HasTag(LawlessZoneAlertAreaDefine_1.lawLessZoneStealthTagId) ?? !1)
    }
    vbS()
    {
        this.C6c?.EndTask();
        this.C6c = void 0;
        this.nlt = 0
    }
    pbS(e)
    {
        var t, i;
        this.mbS !== e && (t = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0, (i = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(401)) ? (e ? i.EnableConditionalPerceptionAbility(0) : i.DisableConditionalPerceptionAbility(0); this.mbS = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("AlertArea", 10, "[无法地带区域警戒] 条件感知能力状态变化", ["Enabled", e], ["RoleEntityId";
this.nlt])) : (e && Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[无法地带区域警戒] 启用条件感知时找不到玩家组件", ["PlayerId", t], ["RoleEntityId";
this.nlt]); this.mbS = !1))
    }
    HandleCloseViewOperation(e)
    {
        var t = this.dbS.get(e);
        t && (2 === t.PreOperation ? this.dbS.delete(e) : 1 === t.PreOperation ? (this.dbS.delete(e), UiManager_1.UiManager.CloseViewById(t.ViewId)) : t.PreOperation = 2)
    }
    HandleOpenViewOperation(e, t)
    {
        var i = this.dbS.get(e);
        i && (2 === i.PreOperation ? (this.dbS.delete(e), UiManager_1.UiManager.CloseViewById(i.ViewId)) : this.dbS.set(e,
        {
            ViewId: t,
            PreOperation: 1
        }))
    }
}
exports.LawlessZoneAlertAreaLogic = LawlessZoneAlertAreaLogic;
//# sourceMappingURL=LawlessZoneAlertAreaLogic.js.map
