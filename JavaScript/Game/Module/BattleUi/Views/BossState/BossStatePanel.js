"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossStatePanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BattleUiControl_1 = require("../../BattleUiControl"),
    BattleUiDefine_1 = require("../../BattleUiDefine"),
    BattleChildViewPanel_1 = require("../BattleChildViewPanel/BattleChildViewPanel"),
    CommonBossStateDoubleView_1 = require("./CommonBossStateDoubleView"),
    CommonBossStateMultiLayerView_1 = require("./CommonBossStateMultiLayerView"),
    CommonBossStateView_1 = require("./CommonBossStateView"),
    MergeMonsterHeadStateView_1 = require("./MergeMonsterHeadStateView"),
    TowerMergeMonsterHeadStateView_1 = require("./TowerMergeMonsterHeadStateView"),
    bossStateViewClassMap = new Map([
        [1, CommonBossStateView_1.CommonBossStateView],
        [2, CommonBossStateDoubleView_1.CommonBossStateDoubleView],
        [3, CommonBossStateMultiLayerView_1.CommonBossStateMultiLayerView]
    ]);
class BossStatePanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.snC = new Set, this.anC = new Map, this.jvh = -1, this.Urt = void 0, this
                .Art = void 0, this.Prt = void 0, this.H40 = void 0, this.xrt = 0, this.wrt = 0, this.hnC = [], this
                .zpe = (t, e) => {
                    var i, s;
                    e?.Valid && (i = e.Id, this.snC.has(i)) && (this.snC.delete(i), this.anC.delete(i), -1 < (s =
                            this.hnC.indexOf(i)) && this.hnC.splice(s, 1), EventSystem_1.EventSystem
                        .RemoveWithTargetUseKey(this, e, EventDefine_1.EEventName.RemoveEntity, this.zpe), i ===
                        this.jvh) && this.IsTargetExist() && (this.qrt(!1), this.lnC())
                }, this.AQe = (t, e, i, s) => {
                    this.jvh !== t && !this._nC(this.jvh, t) || 2 !== e.CueType && 14 !== e.CueType || this.Art
                        ?.ChangeBuff(e, i, s, t)
                }, this.Nrt = t => {
                    var e;
                    ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(1, t.IsVisible), t.IsVisible ?
                        this.Prt ? (this.Prt.Refresh(t), this.Prt.IsShowOrShowing || this.Prt.Show()) : (this.Prt =
                            new MergeMonsterHeadStateView_1.MergeMonsterHeadStateView, this.Prt.Refresh(t), t = this
                            .GetItem(0), e = BattleUiControl_1.BattleUiControl.Pool.GetSrcActor(this.Prt
                                .GetResourceId()), e = LguiUtil_1.LguiUtil.DuplicateActor(e, t), this.Prt
                            .NewByRootActorAsync(e)
                            .finally(() => {
                                this.Prt.Info && this.Prt.Show()
                            })) : this.Prt && !this.Prt.IsHideOrHiding && (this.Prt.Refresh(void 0), this.Prt
                        .Hide())
                }, this.Ort = t => {
                    this.Prt && this.Prt.Info === t && this.Prt.OnHealthChanged()
                }, this.j40 = t => {
                    var e;
                    ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(3, t.IsVisible), t.IsVisible ?
                        this.H40 ? (this.H40.Refresh(t), this.H40.IsShowOrShowing || this.H40.Show()) : (this.H40 =
                            new TowerMergeMonsterHeadStateView_1.TowerMergeMonsterHeadStateView, this.H40.Refresh(
                            t), t = this.GetItem(0), e = BattleUiControl_1.BattleUiControl.Pool.GetSrcActor(this.H40
                                .GetResourceId()), e = LguiUtil_1.LguiUtil.DuplicateActor(e, t), this.H40
                            .NewByRootActorAsync(e)
                            .finally(() => {
                                this.H40.Info && this.H40.Show()
                            })) : this.H40 && !this.H40.IsHideOrHiding && (this.H40.Refresh(void 0), this.H40
                        .Hide())
                }, this.$40 = t => {
                    this.H40 && this.H40.Info === t && this.H40.OnHealthChanged()
                }, this.OnLanguageChange = () => {
                    this.Art?.OnLanguageChange(), this.Prt?.OnLanguageChange(), this.H40?.OnLanguageChange()
                }, this.cF_ = t => {
                    this.Art?.HideBossName(t)
                }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem]
            ]
        }
        InitializeTemp() {
            this.xrt = CommonParamById_1.configCommonParamById.GetIntConfig("BossStateShowDistance"), this.wrt =
                CommonParamById_1.configCommonParamById.GetIntConfig("BossStateShowMaxDistance")
        }
        async InitializeAsync() {
            await this.Frt(), this.cnC()
        }
        Reset() {
            this.qrt(), this.lnC(), this.Hrt(), this.Art = void 0, ModelManager_1.ModelManager.BattleUiModel
                .UpdateBossStateArea(0, !1), ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(1, !1),
                ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(3, !1), super.Reset()
        }
        InitializeBossBarList() {
            var t = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (t)
                for (const e of t) e.IsInit && this.dnC(e) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(
                    this, e, EventDefine_1.EEventName.RemoveEntity, this.zpe)
        }
        async Frt() {
            this.Urt = new Map;
            const s = [];
            BattleUiDefine_1.bossStateViewResourceIdMap.forEach((t, e) => {
                var i = this.GetItem(0),
                    t = BattleUiControl_1.BattleUiControl.Pool.GetHeadStateView(t);
                t && (t.K2_AttachRootComponentTo(i), i = new(bossStateViewClassMap.get(e)), this.Urt.set(e,
                    i), s.push(i.NewByRootActorAsync(t)))
            }), await Promise.all(s)
        }
        Hrt() {
            for (const t of this.Urt.values()) t.DestroyCompatible();
            this.Urt = void 0
        }
        async jrt(t, e, i) {
            if (!this.Art) {
                if (this.Art = this.Urt.get(e), !this.Art) {
                    var s = BattleUiDefine_1.bossStateViewResourceIdMap.get(e),
                        n = bossStateViewClassMap.get(e),
                        a = this.GetItem(0);
                    if (s && n && a) {
                        n = new n;
                        if (n.SetCheckValidCallback(t => {
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96, "Boss状态条 已无效"), t === this
                                    .Art && this.qrt()
                            }), this.Urt.set(e, n), await n.NewByResourceId(a, s), this.Art = n, !this
                            .IsTargetExist()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96,
                            "Boss状态条 目标已失效"), void this.qrt()
                    }
                }
                this.Art ? (i && this.Art.UpdateStyle(i), this.Art.Activate(t), ModelManager_1.ModelManager
                    .BattleUiModel.ExploreModeData.UpdateBossState(!0), ModelManager_1.ModelManager
                    .BattleUiModel.UpdateBossStateArea(0, !0)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Battle", 96, "显示Boss状态条时找不到对应View", ["type:", e])
            }
        }
        qrt(t = !0) {
            var e;
            this.Art && (e = EntitySystem_1.EntitySystem.Get(this.jvh), this.Art.Deactivate(e), t ? this.Art
            .Hide() : this.Art.HideWithAnim(), this.Art instanceof CommonBossStateDoubleView_1
                .CommonBossStateDoubleView ? (this.hnC.length = 0, this.Urt.delete(2)) : this
                .Art instanceof CommonBossStateMultiLayerView_1.CommonBossStateMultiLayerView && this.Urt
                .delete(3), this.Art = void 0, ModelManager_1.ModelManager.BattleUiModel.ExploreModeData
                .UpdateBossState(!1), ModelManager_1.ModelManager.BattleUiModel.UpdateBossStateArea(0, !1))
        }
        OnTickBattleChildViewPanel(t) {
            BossStatePanel.vJe.Start(), this.cnC(), this.Art?.Tick(t), this.Prt?.Tick(t), this.H40?.Tick(t),
                BossStatePanel.vJe.Stop()
        }
        OnChangeBossBar(t) {
            this.Art && (this.qrt(), this.lnC()), this.jvh = t;
            t = this.mnC();
            let e = t?.BossViewConfig?.BossStateViewType ?? 0;
            var i = t?.BossViewConfig?.BossStateViewStyle ?? void 0,
                t = (t?.LifeMaxCustomizationId ? e = 3 : void 0 !== i && "DoubleView" === i.Type && (e = 2),
                    bossStateViewClassMap.get(Number(e)));
            t && ((t = EntitySystem_1.EntitySystem.Get(this.jvh)) ? this.jrt(t, e, i) : Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Battle", 17, "显示Boss状态条时找不到对应Boss实体"))
        }
        cnC() {
            var t = this.fnC(); - 1 === t ? this.IsTargetExist() && (this.qrt(!1), this.lnC()) : this.jvh === t ||
                this._nC(this.jvh, t) || this.OnChangeBossBar(t)
        }
        _nC(t, e) {
            if (this.Art instanceof CommonBossStateDoubleView_1.CommonBossStateDoubleView) {
                if (this.hnC.includes(t) && this.hnC.includes(e)) return !0;
                var i = EntitySystem_1.EntitySystem.Get(t)
                    ?.GetComponent(0),
                    s = EntitySystem_1.EntitySystem.Get(e)
                    ?.GetComponent(0),
                    n = i?.GetSummonerId() ?? 0;
                if (0 < n && i && s?.CustomServerEntityIds.includes(i.GetCreatureDataId())) return this.hnC.push(t,
                    e), !0;
                n = s?.GetSummonerId() ?? 0;
                if (0 < n && s && i?.CustomServerEntityIds.includes(s.GetCreatureDataId())) return this.hnC.push(t,
                    e), !0;
                this.hnC.length = 0
            }
            return !1
        }
        lnC() {
            this.jvh = -1
        }
        fnC() {
            var t = Global_1.Global.BaseCharacter;
            if (!t) return -1;
            if (0 === this.snC.size) return -1;
            let e = -1,
                i = MathUtils_1.MathUtils.Int32Max;
            for (const a of this.snC) {
                var s, n = EntitySystem_1.EntitySystem.Get(a);
                n && (n = n.GetComponent(3)) && (n = n.Owner.GetSquaredDistanceTo(t), (s = this.anC.get(a)) ? n <=
                    s && n < i && (i = n, e = a) : n > this.wrt || (n <= this.xrt && n < i && (i = n, e = a),
                        n > this.xrt && n <= this.wrt && -1 !== this.jvh && n < i && (i = n, e = a)))
            }
            return e
        }
        mnC() {
            if (this.jvh) return this.Qrt(this.jvh)
        }
        Qrt(t) {
            return EntitySystem_1.EntitySystem.Get(t)
                .GetComponent(0)
                ?.GetMonsterComponent()
        }
        IsTargetExist() {
            return -1 !== this.jvh
        }
        dnC(t) {
            if (!t?.Valid) return !1;
            var e = t.Entity.GetComponent(0);
            if (!e) return !1;
            e = e.GetMonsterComponent();
            if (!e) return !1;
            let i = 0;
            var e = e.BossViewConfig;
            return 0 !== (i = e ? e.BossStateViewType : i) && !this.snC.has(t.Id) && (this.snC.add(t.Id), e
                ?.ShowDistance && (e = e.ShowDistance * e.ShowDistance, this.anC.set(t.Id, e)), !0)
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddUITexture, this.AQe), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.BattleUiMergeHeadStateVisibleChanged, this.Nrt),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMergeHeadStateHealthChanged, this
                    .Ort), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .BattleUiTowerMergeHeadStateVisibleChanged, this.j40), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.BattleUiTowerMergeHeadStateMonsterHpChanged, this.$40), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, this.OnLanguageChange), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.GmHideMissionAndBossName, this.cF_)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.CharOnBuffAddUITexture, this.AQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.BattleUiMergeHeadStateVisibleChanged, this.Nrt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.BattleUiMergeHeadStateHealthChanged, this.Ort), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.BattleUiTowerMergeHeadStateVisibleChanged, this.j40),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .BattleUiTowerMergeHeadStateMonsterHpChanged, this.$40), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.TextLanguageChange, this.OnLanguageChange), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.GmHideMissionAndBossName, this.cF_)
        }
        OnCreateEntity(t) {
            t && this.dnC(t) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t, EventDefine_1.EEventName
                .RemoveEntity, this.zpe)
        }
        GetUiActorForGuide() {
            return this.Art?.GetRootActor()
        }
    }(exports.BossStatePanel = BossStatePanel)
    .vJe = Stats_1.Stat.Create("[BattleView]BossStatePanelTick");
//# sourceMappingURL=BossStatePanel.js.map
