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
class StrengthHandle extends HudUnitHandleBase_1.HudUnitHandleBase
{
    constructor()
    {
        super(...arguments);
        this.vni = void 0;
        this.Rni = 0;
        this.X9e = void 0;
        this.Xte = void 0;
        this.ldt = [];
        this.jwy = [];
        this.$wy = t =>
        {
            this.jwy.includes(t) || this.jwy.push(t);
            this.vni && (this.vni.AddStrengthItem(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("HudUnit", 17, "增加额外体力条", ["strengthItemType", t])
        };
        this.Wwy = t =>
        {
            var e = this.jwy.indexOf(t);
            0 <= e && this.jwy.splice(e, 1);
            this.vni && (this.vni.RemoveStrengthItem(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("HudUnit", 17, "移除额外体力条", ["strengthItemType", t])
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
            this.Rni === e.Id && this.HDr(e)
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
        this.CRl = (t, e) =>
        {
            this.vni && this.aZy()
        };
        this.Nwy = (t, e) =>
        {
            this.vni && this.aZy()
        };
        this.Wef = t =>
        {
            this.vni && this.hZy()
        };
        this.lZy = (t, e) =>
        {
            this.vni && this._Zy()
        }
    }
    OnInitialize()
    {
        super.OnInitialize();
        this.NewHudUnit(StrengthUnit_1.StrengthUnit, "UiItem_PhysicalBar").then(t =>
        {
            this.vni = t;
            this.vni && ((t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()) ? (this.uZy(); this.c$e(t); this.vni.RefreshRoleData(t); this.zAl(t)) : this.vni.SetVisible(!1))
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddStrengthItem; this.$wy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveStrengthItem; this.Wwy)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddStrengthItem; this.$wy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveStrengthItem; this.Wwy), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
    }
    HDr(t)
    {
        this.m$e(t);
        this.Rni = 0;
        this.X9e = void 0;
        this.Xte = void 0
    }
    c$e(t)
    {
        var e;
        t && (e = t.EntityHandle.Id; this.Rni !== e) && (this.Rni = e; this.X9e = t.EntityHandle, EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t.EntityHandle, EventDefine_1.EEventName.RemoveEntity; this.zpe); e = t.GameplayTagComponent; this.Xte = e) && (this.mdt(e, flyTag; this.CRl); this.mdt(e, flyStrengthTag; this.Nwy); this.mdt(e, motorcycleFlyTag; this.lZy); this.mdt(e, -689911122; this.VQ_, !0); this.mdt(e, 591434694; this.jHg, !0); this.mdt(e, -967083046; this.YTp, !0))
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
        s && i(e, t.HasTag(e));
        s = t.ListenForTagAddOrRemove(e, i, StrengthHandle.SYe);
        s && this.ldt.push(s)
    }
    aZy()
    {
        this.Xte?.HasTag(flyTag) || this.Xte?.HasTag(flyStrengthTag) ? (this.vni.AddStrengthItem(2), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加飞行体力条")) : (this.vni.RemoveStrengthItem(2), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "移除飞行体力条"))
    }
    hZy()
    {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData?.LastDriving ? (this.vni.AddStrengthItem(4), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加摩托车体力条")) : (this.vni.RemoveStrengthItem(4), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "移除摩托车体力条"))
    }
    _Zy()
    {
        this.Xte?.HasTag(motorcycleFlyTag) ? (this.vni.AddStrengthItem(3), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加摩托车飞行体力条")) : (this.vni.RemoveStrengthItem(3), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "移除摩托车飞行体力条"))
    }
    uZy()
    {
        if (this.Xte)
            for (const t of this.jwy) this.vni.AddStrengthItem(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "增加额外体力条", ["strengthItemType", t])
    }
    zAl(t)
    {
        this.vni && (this.aZy(); this.hZy(); this._Zy())
    }
}(exports.StrengthHandle = StrengthHandle).kQe = Stats_1.Stat.Create("[ChangeRole]StrengthHandle");
StrengthHandle.SYe = Stats_1.Stat.Create("[StrengthHandle]ListenTag");
//# sourceMappingURL=StrengthHandle.js.map
