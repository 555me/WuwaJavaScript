"use strict";
var _a;
__decorate = this && this.__decorate || function (e, t, a, r)
{
    var n;
    i = arguments.length;
    o = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, a) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, a, r);
    else
        for (var s = e.length - 1; 0 <= s; s--)(n = e[s]) && (o = (i < 3 ? n(o) : 3 < i ? n(t, a, o) : n(t, a)) || o);
    return 3 < i && o && Object.defineProperty(t, a, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageUiController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ExtraDamageTextById_1 = require("../../../Core/Define/ConfigQuery/ExtraDamageTextById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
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
        const t = new CustomPromise_1.CustomPromise;
        return DamageUiManager_1.DamageUiManager.PreloadAsync().then(() =>
        {
            t.SetResult(!0)
        }; e =>
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("CombatInfo", 17, "Preload异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 17, "Preload异常", ["error", e]);
            t.SetResult(!1)
        }), ["DamageUiController Preload", t]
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
    static vjS(e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement1:
                return 1;
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement2:
                return 2;
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement3:
                return 3;
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement4:
                return 4;
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement5:
                return 5;
            case Protocol_1.Aki.Protocol.Vks.Proto_DarkTideAtkElement6:
                return 6;
            case Protocol_1.Aki.Protocol.Vks.Proto_Atk:
                return 0;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "未知的攻击力属性Id", ["atkId", e]), 0
        }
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
    static DamageShowNotify(e, t, a)
    {
        e && DamageUiController.ApplyExtraDamage(t.s5n, t.nAs, e)
    }
    static ApplyExtraDamage(e, t, a)
    {
        var r, n;
        0 !== t && (e = ExtraDamageTextById_1.configExtraDamageTextById.GetConfig(e)) && (r = a.GetComponent(3); n = 0 < t, DamageUiManager_1.DamageUiManager.ApplyDamage(t, 0, r.ActorLocation, a, !1, n, e.DamageTextId, "", e.DamageTextAreaId))
    }
    static StartUeDamageUiManager()
    {
        DamageUiManager_1.DamageUiManager.StartUeDamageUiManager()
    }
    static StopUeDamageUiManager()
    {
        DamageUiManager_1.DamageUiManager.StopUeDamageUiManager()
    }
    static SetUeDamageConfig(e; t = !1)
    {
        DamageUiManager_1.DamageUiManager.SetUeDamageConfig(e, t)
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
DamageUiController.GUe = (e, t, a) =>
{
    DamageUiController.c$e(t.Entity)
};
DamageUiController.zpe = (e, t) =>
{
    DamageUiController.m$e(t.Entity)
};
DamageUiController.O2t = (e, t, a, r, n) =>
{
    var i = r.Damage;
    o = r.DamageData;
    switch (o.CalculateType)
    {
        case 0:
            ModelManager_1.ModelManager.BattleUiModel.ExploreModeData.BeHit(t);
            var s = 0 !== r.DamageAtkId;
            DamageUiManager_1.DamageUiManager.ApplyDamage(r.Damage, s ? DamageUiController.vjS(r.DamageAtkId) : r.Element, n, t, a.IsCritical, !1, o.DamageTextType, a.IsImmune ? BattleUiDefine_1.IMMUNITY_DAMAGE_TEXT : "", o.DamageTextAreaId), s && 0 !== r.ElementDamageAtkId && DamageUiManager_1.DamageUiManager.ApplyDamage(r.ElementDamage, DamageUiController.vjS(r.ElementDamageAtkId), n, t, a.IsCritical, !1, o.DamageTextType, a.IsImmune ? BattleUiDefine_1.IMMUNITY_DAMAGE_TEXT : "", o.DamageTextAreaId);
            break;
        case 1:
            s = t.GetComponent(3);
            DamageUiManager_1.DamageUiManager.ApplyDamage(-i, 0, s.ActorLocation, t, !1, !0, o.DamageTextType, void 0, o.DamageTextAreaId)
    }
};
DamageUiController.G2t = (e, t, a) =>
{
    a && (e = (a = EntitySystem_1.EntitySystem.Get(e)).GetComponent(3), DamageUiManager_1.DamageUiManager.ApplyDamage(-1, 0, e.ActorLocation, a, !1, !0, Number(t.Parameters[0]), t.Parameters[1], Number(t.Parameters[2] ?? 0)))
};
DamageUiController.XBo = () =>
{
    DamageUiManager_1.DamageUiManager.OnEditorPlatformChanged()
};
DamageUiController.iJe = () =>
{
    var e = UiLayer_1.UiLayer.GetBattleViewUnit(0);
    t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(16);
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "设置伤害数字可见性", ["visible", t]);
    e.SetUIActive(t)
}, __decorate([CombatMessage_1.CombatNet.Listen("H8S", !1)], DamageUiController, "DamageShowNotify", null);
exports.DamageUiController = DamageUiController;
//# sourceMappingURL=DamageUiController.js.map
