"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StrengthHandle = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
StrengthUnit_1 = require("../HudUnit/StrengthUnit");
HudUnitHandleBase_1 = require("./HudUnitHandleBase");
flyTag = -2027866845;
flyStrengthTag = -930426413;
motorcycleFlyTag = 1528726395;
motorcycleTag = 346080557;
mechanicalTag = 225676701;
class StrengthHandle extends HudUnitHandleBase_1.HudUnitHandleBase
{
    constructor()
    {
        super(...arguments);
        this.vni = void 0;
        this.Rni = 0;
        this.X9e = void 0;
        this.ldt = [];
        this.Yry = [];
        this.zry = t =>
        {
            this.Yry.includes(t) || this.Yry.push(t);
            t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            t && this.zAl(t)
        };
        this.Jry = t =>
        {
            t = this.Yry.indexOf(t), 0 <= t && this.Yry.splice(t, 1);
            t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            t && this.zAl(t)
        };
        this.xie = () =>
        {
            StrengthHandle.kQe.Start();
            var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            this.X9e ? this.HDr(this.X9e) : this.vni.SetVisible(!0);
            this.c$e(t);
            this.vni && (this.vni.RefreshRoleData(t); this.zAl(t)), StrengthHandle.kQe.Stop()
        };
        this.zpe = (t, e) =>
        {
            this.HDr(e)
        };
        this.UWi = (t, e) =>
        {
            var i;
            this.vni && (i = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData(); this.zAl(i); t === motorcycleTag) && (this.vni.SetDriving(e), e || (this.vni.UpdateMotorBarState(!1); this.vni.SetStandardBarMode(!0, !0); this.vni.SwapPlace(!1)))
        };
        this.VQ_ = (t, e) =>
        {
            this.vni && this.vni.SetVisible(!e, 1)
        };
        this.jHg = (t, e) =>
        {
            this.vni && this.vni.SetFirstPersonState(e)
        };
        this.YTp = (t, e) =>
        {
            this.vni && this.vni.SetOverShoulderState(e)
        };
        this.Emp = (t, e) =>
        {
            var i;
            e && (i = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData(); this.zAl(i));
            this.vni && this.vni.UpdateMotorBarState(e)
        }
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.NewHudUnit(StrengthUnit_1.StrengthUnit, "UiItem_PhysicalBar").then(t =>
        {
            this.vni = t;
            this.vni && ((t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()) ? (this.c$e(t); this.vni.RefreshRoleData(t); this.zAl(t)) : this.vni.SetVisible(!1))
        }, () =>
        {})
    }
    OnDestroyed()
    {
        this.vni = void 0;
        this.X9e && this.HDr(this.X9e), super.OnDestroyed()
    }
    OnShowHud()
    {}
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddStrengthItem; this.zry), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveStrengthItem; this.Jry)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddStrengthItem; this.zry), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveStrengthItem; this.Jry), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
    }
    HDr(t)
    {
        this.m$e(t);
        this.Rni = 0;
        this.X9e = void 0
    }
    c$e(t)
    {
        var e;
        t && (e = t.EntityHandle.Id; this.Rni !== e) && (this.Rni = e; this.X9e = t.EntityHandle, EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe); e = t.GameplayTagComponent) && (this.mdt(e, flyTag; this.UWi); this.mdt(e, flyStrengthTag; this.UWi); this.mdt(e, motorcycleTag; this.UWi); this.mdt(e, mechanicalTag; this.UWi); this.mdt(e, -689911122; this.VQ_, !0); this.mdt(e, 591434694; this.jHg, !0); this.mdt(e, -967083046; this.YTp, !0); this.mdt(e, motorcycleFlyTag; this.Emp, !0); this.vni?.SetDriving(e.HasTag(motorcycleTag)))
    }
    m$e(t)
    {
        if (t?.Valid && this.Rni === t.Id)
        {
            EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity; this.zpe);
            for (const e of this.ldt) e.EndTask();
            this.ldt.length = 0
        }
    }
    mdt(t, e, i; s = !1)
    {
        s && t.HasTag(e) && i(e, !0);
        s = t.ListenForTagAddOrRemove(e, i, StrengthHandle.SYe);
        s && this.ldt.push(s)
    }
    zAl(t)
    {
        var e;
        this.vni && (t = t?.GameplayTagComponent) && (0 < this.Yry.length ? (e = this.Yry[0]; this.vni.AddStrengthItem(e, 1); this.vni.SetStandardBarMode(!0); this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加额外体力条", ["strengthItemType", e])) : (t.HasTag(mechanicalTag) ? (this.vni.AddStrengthItem(5, 2); this.vni.SetStandardBarMode(!1); this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 97, "增加Aimisi机甲体力条")) : this.vni.SetStandardBarMode(!0), t.HasTag(flyTag) || t.HasTag(flyStrengthTag) ? (this.vni.AddStrengthItem(2, 1); this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加飞行体力条")) : (t.HasTag(motorcycleFlyTag) && (this.vni.AddStrengthItem(3, 3); this.vni.SwapPlace(!0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("HudUnit", 97, "增加摩托车飞行体力条"), t.HasTag(motorcycleTag) ? (this.vni.AddStrengthItem(4, 1); this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加摩托车体力条")) : this.vni.SwapPlace(!1))))
    }
}(exports.StrengthHandle = StrengthHandle).kQe = Stats_1.Stat.Create("[ChangeRole]StrengthHandle");
StrengthHandle.SYe = Stats_1.Stat.Create("[StrengthHandle]ListenTag");
//# sourceMappingURL=StrengthHandle.js.map
