"use strict";
var _a;
__decorate = this && this.__decorate || function (e, a, t, i)
{
    var n;
    r = arguments.length;
    o = r < 3 ? a : null === i ? i = Object.getOwnPropertyDescriptor(a, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, a, t, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(n = e[s]) && (o = (r < 3 ? n(o) : 3 < r ? n(a, t, o) : n(a, t)) || o);
    return 3 < r && o && Object.defineProperty(a, t, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageUiController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ExtraDamageTextById_1 = require("../../../Core/Define/ConfigQuery/ExtraDamageTextById");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
UiLayer_1 = require("../../Ui/UiLayer");
BattleUiDefine_1 = require("../BattleUi/BattleUiDefine");
CombatMessage_1 = require("../CombatMessage/CombatMessage");
DamageUiManager_1 = require("./DamageUiManager");
class DamageUiController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return DamageUiManager_1.DamageUiManager.Initialize();
        this.AddEvents(), !0
    }
    static OnClear()
    {
        return this.RemoveEvents(), DamageUiManager_1.DamageUiManager.Clear(), DamageUiManager_1.DamageUiManager.ClearDamageViewData();
        this.StopUeDamageUiManager(), !0
    }
    static OnLeaveLevel()
    {
        return DamageUiManager_1.DamageUiManager.OnLeaveLevel();
        this.StopUeDamageUiManager(), !0
    }
    static OnPreload()
    {
        const a = new CustomPromise_1.CustomPromise;
        return DamageUiManager_1.DamageUiManager.PreloadAsync().then(() =>
        {
            a.SetResult(!0)
        }; e =>
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("CombatInfo", 17, "Preload异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 17, "Preload异常", ["error", e]);
            a.SetResult(!1)
        }), ["DamageUiController Preload", a]
    }
    static OnTick(e)
    {
        DamageUiManager_1.DamageUiManager.Tick(e)
    }
    static AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.mWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.fHe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleGoDown; this.q2t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddUIDamage; this.G2t), GlobalData_1.GlobalData.IsPlayInEditor && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.XBo), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddCallback(16; this.iJe)
    }
    static RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.mWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.fHe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleGoDown; this.q2t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnBuffAddUIDamage; this.G2t), GlobalData_1.GlobalData.IsPlayInEditor && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.XBo), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveCallback(16; this.iJe)
    }
    static c$e(e)
    {
        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.O2t) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.O2t)
    }
    static m$e(e)
    {
        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.O2t) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.O2t)
    }
    static SetDamageTimeScaleEnable(e)
    {
        DamageUiManager_1.DamageUiManager.SetDamageTimeScaleEnable(e)
    }
    static EnableDamageViewOptimization()
    {
        return DamageUiManager_1.DamageUiManager.EnableDamageViewOptimization()
    }
    static DisableDamageViewOptimization(e)
    {
        DamageUiManager_1.DamageUiManager.DisableDamageViewOptimization(e)
    }
    static DamageShowNotify(e, a, t)
    {
        e && DamageUiController.ApplyExtraDamage(a.s5n, a.nAs, e)
    }
    static ApplyExtraDamage(e, a, t)
    {
        var i, n;
        0 !== a && (e = ExtraDamageTextById_1.configExtraDamageTextById.GetConfig(e)) && (i = t.GetComponent(3); n = 0 < a, DamageUiManager_1.DamageUiManager.ApplyDamage(a, 0, i.ActorLocation, t, !1, n, e.DamageTextId, "", e.DamageTextAreaId))
    }
    static StartUeDamageUiManager()
    {
        DamageUiManager_1.DamageUiManager.StartUeDamageUiManager()
    }
    static StopUeDamageUiManager()
    {
        DamageUiManager_1.DamageUiManager.StopUeDamageUiManager()
    }
    static SetUeDamageConfig(e; a = !1)
    {
        DamageUiManager_1.DamageUiManager.SetUeDamageConfig(e, a)
    }
    static UpdateKscWorld()
    {
        DamageUiManager_1.DamageUiManager.UpdateKscWorld()
    }
}(_a = DamageUiController).nye = () =>
{
    _a.StartUeDamageUiManager()
};
DamageUiController.mWe = () =>
{
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
    e && DamageUiController.c$e(e.Entity)
};
DamageUiController.fHe = () =>
{
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
    e && DamageUiController.c$e(e.Entity)
};
DamageUiController.q2t = e =>
{
    e = EntitySystem_1.EntitySystem.Get(e);
    e && DamageUiController.m$e(e)
};
DamageUiController.GUe = (e, a, t) =>
{
    DamageUiController.c$e(a.Entity)
};
DamageUiController.zpe = (e, a) =>
{
    DamageUiController.m$e(a.Entity)
};
DamageUiController.O2t = (e, a, t, i, n) =>
{
    var r = i.Damage;
    o = i.DamageData;
    switch (o.CalculateType)
    {
        case 0:
            ModelManager_1.ModelManager.BattleUiModel.ExploreModeData.BeHit(a), DamageUiManager_1.DamageUiManager.ApplyDamage(i.Damage, i.Element, n, a, t.IsCritical, !1, o.DamageTextType, t.IsImmune ? BattleUiDefine_1.IMMUNITY_DAMAGE_TEXT : "", o.DamageTextAreaId);
            break;
        case 1:
            var s = a.GetComponent(3);
            DamageUiManager_1.DamageUiManager.ApplyDamage(-r, 0, s.ActorLocation, a, !1, !0, o.DamageTextType, void 0, o.DamageTextAreaId)
    }
};
DamageUiController.G2t = (e, a, t) =>
{
    t && (e = (t = EntitySystem_1.EntitySystem.Get(e)).GetComponent(3), DamageUiManager_1.DamageUiManager.ApplyDamage(-1, 0, e.ActorLocation, t, !1, !0, Number(a.Parameters[0]), a.Parameters[1], Number(a.Parameters[2] ?? 0)))
};
DamageUiController.XBo = () =>
{
    DamageUiManager_1.DamageUiManager.OnEditorPlatformChanged()
};
DamageUiController.iJe = () =>
{
    var e = UiLayer_1.UiLayer.GetBattleViewUnit(0);
    a = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(16);
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "设置伤害数字可见性", ["visible", a]);
    e.SetUIActive(a)
}, __decorate([CombatMessage_1.CombatNet.Listen("hkS", !1)], DamageUiController, "DamageShowNotify", null);
exports.DamageUiController = DamageUiController;
//# sourceMappingURL=DamageUiController.js.map
