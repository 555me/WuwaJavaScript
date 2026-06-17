"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StrengthHandle = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    StrengthUnit_1 = require("../HudUnit/StrengthUnit"),
    HudUnitHandleBase_1 = require("./HudUnitHandleBase"),
    flyTag = -2027866845,
    motorcycleFlyTag = 1528726395,
    motorcycleTag = 346080557,
    mechanicalTag = 225676701;
class StrengthHandle extends HudUnitHandleBase_1.HudUnitHandleBase {
        constructor() {
            super(...arguments), this.vni = void 0, this.Rni = 0, this.X9e = void 0, this.ldt = [], this.xie =
        () => {
                StrengthHandle.kQe.Start();
                var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                this.X9e ? this.HDr(this.X9e) : this.vni.SetVisible(!0), this.c$e(t), this.vni && (this.vni
                    .RefreshRoleData(t), this.zAl(t)), StrengthHandle.kQe.Stop()
            }, this.zpe = (t, i) => {
                this.HDr(i)
            }, this.UWi = (t, i) => {
                var e;
                this.vni && (e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData(), this.zAl(e), t ===
                    motorcycleTag) && (this.vni.SetDriving(i), i || (this.vni.UpdateMotorBarState(!1), this
                    .vni.SetStandardBarMode(!0, !0), this.vni.SwapPlace(!1)))
            }, this.VQ_ = (t, i) => {
                this.vni && this.vni.SetVisible(!i, 1)
            }, this.jHg = (t, i) => {
                this.vni && this.vni.SetFirstPersonState(i)
            }, this.YTp = (t, i) => {
                this.vni && this.vni.SetOverShoulderState(i)
            }, this.Emp = (t, i) => {
                var e;
                i && (e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData(), this.zAl(e)), this.vni &&
                    this.vni.UpdateMotorBarState(i)
            }
        }
        OnInitialize() {
            super.OnInitialize(), this.NewHudUnit(StrengthUnit_1.StrengthUnit, "UiItem_PhysicalBar")
                .then(t => {
                    this.vni = t, this.vni && ((t = ModelManager_1.ModelManager.BattleUiModel
                    .GetCurRoleData()) ? (this.c$e(t), this.vni.RefreshRoleData(t), this.zAl(t)) : this.vni
                        .SetVisible(!1))
                }, () => {})
        }
        OnDestroyed() {
            this.vni = void 0, this.X9e && this.HDr(this.X9e), super.OnDestroyed()
        }
        OnShowHud() {}
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick, this.xie)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick, this.xie),
                EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
        }
        HDr(t) {
            this.m$e(t), this.Rni = 0, this.X9e = void 0
        }
        c$e(t) {
            var i;
            t && (i = t.EntityHandle.Id, this.Rni !== i) && (this.Rni = i, this.X9e = t.EntityHandle, EventSystem_1
                .EventSystem.AddWithTargetUseHoldKey(this, t.EntityHandle, EventDefine_1.EEventName
                    .RemoveEntity, this.zpe), i = t.GameplayTagComponent) && (this.mdt(i, flyTag, this.UWi),
                this.mdt(i, motorcycleTag, this.UWi), this.mdt(i, mechanicalTag, this.UWi), this.mdt(i, -
                    689911122, this.VQ_, !0), this.mdt(i, 591434694, this.jHg, !0), this.mdt(i, -967083046, this
                    .YTp, !0), this.mdt(i, motorcycleFlyTag, this.Emp, !0), this.vni?.SetDriving(i.HasTag(
                    motorcycleTag)))
        }
        m$e(t) {
            if (t?.Valid && this.Rni === t.Id) {
                EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, t, EventDefine_1.EEventName.RemoveEntity,
                    this.zpe);
                for (const i of this.ldt) i.EndTask();
                this.ldt.length = 0
            }
        }
        mdt(t, i, e, s = !1) {
            s && t.HasTag(i) && e(i, !0);
            s = t.ListenForTagAddOrRemove(i, e, StrengthHandle.SYe);
            s && this.ldt.push(s)
        }
        zAl(t) {
            this.vni && (t = t?.GameplayTagComponent) && (t.HasTag(mechanicalTag) ? (this.vni.AddStrengthItem(5, 2),
                    this.vni.SetStandardBarMode(!1), this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("HudUnit", 96, "增加Aimisi机甲体力条")) : this.vni.SetStandardBarMode(!0), t.HasTag(
                flyTag) ? (this.vni.AddStrengthItem(2, 1), this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("HudUnit", 17, "增加飞行体力条")) : (t.HasTag(motorcycleFlyTag) && (this.vni
                        .AddStrengthItem(3, 3), this.vni.SwapPlace(!0), Log_1.Log.CheckDebug()) && Log_1.Log
                    .Debug("HudUnit", 96, "增加摩托车飞行体力条"), t.HasTag(motorcycleTag) ? (this.vni.AddStrengthItem(4,
                        1), this.vni.SwapPlace(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17,
                        "增加摩托车体力条")) : this.vni.SwapPlace(!1)))
        }
    }(exports.StrengthHandle = StrengthHandle)
    .kQe = Stats_1.Stat.Create("[ChangeRole]StrengthHandle"), StrengthHandle.SYe = Stats_1.Stat.Create(
        "[StrengthHandle]ListenTag");
//# sourceMappingURL=StrengthHandle.js.map
