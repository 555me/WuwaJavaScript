"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HeadStateWeaknessItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    BattleUiControl_1 = require("../../BattleUiControl"),
    lockTag = 2050198060,
    fullTag = 1100879485,
    breakTag = 294347708,
    cdTag = -932739656,
    deBuffTag = -242263999,
    forbidTag = -1976301727,
    CD_BUFF_ID = 3199;
class HeadStateWeaknessItem extends UiPanelBase_1.UiPanelBase {
        constructor() {
            super(...arguments), this.Ymg = 0, this.kG = 1, this.OLm = void 0, this.ac = 0, this.E0 = 0, this.$te =
                void 0, this.Xte = void 0, this.m1t = void 0, this.SPe = void 0, this.Pst = void 0, this.a2d =
                void 0, this.yst = -1, this.zpm = 0, this.BY = 0, this.Axf = 0, this.Rjt = !1, this.DP_ = !1, this
                .eEc = !1, this.Dxf = !1, this.bst = void 0, this.p2a = 0, this.HLm = !1, this.K7f = !1, this
                .X7f = !1, this.Lti = !1, this.ldt = [], this.jgg = !1, this.$gg = void 0, this.VKC = !1, this.zHu =
                (t, i) => {
                    4 === t && (this.X7f = i, this.WLm())
                }, this._yo = (t, i, s) => {
                    t === CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUp ? this.zpm = i : t ===
                        CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUpMax && (this.BY = i), this
                    .Gdl(), this.WLm()
                }, this.YAl = (t, i) => {
                    this.Rjt = i, this.WLm()
                }, this.lNu = (t, i) => {
                    this.DP_ !== i && (this.DP_ = i), this.WLm()
                }, this.QLm = (t, i) => {
                    this.HLm !== i && (this.HLm = i, this.WLm(), this.HLm) && EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.BattleUiShowWeaknessBreakEffect, !0)
                }, this.Uxf = (t, i) => {
                    this.eEc = i, this.GetItem(8)
                        .SetUIActive(this.eEc), this.xxf(), i && this.Wgg(), this.WLm()
                }, this.Bxf = (t, i) => {
                    this.Dxf = i, this.WLm()
                }, this.Y7f = (t, i) => {
                    this.X7f = i, this.WLm()
                }, this.Qgg = () => {
                    this.jgg = !1, this.$gg = void 0, this.OLm?.()
                }
        }
        async InitializeAsync(t, i = 1) {
            this.kG = i;
            i = BattleUiControl_1.BattleUiControl.Pool.GetWeaknessItem(t);
            await this.CreateByActorAsync(i)
        }
        DisableRecycleItem() {
            this.VKC = !0
        }
        DestroyOverride() {
            return this.RootActor && (1 !== this.kG && this.RootItem?.SetUIItemScale(Vector_1.Vector.OneVector),
                    this.RootActor.IsValid()) && !this.VKC && BattleUiControl_1.BattleUiControl.Pool
                .RecycleWeaknessItem(this.RootActor), !0
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UISprite],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UINiagara],
                [7, UE.UIItem],
                [8, UE.UIItem],
                [9, UE.UISprite]
            ]
        }
        OnStart() {
            1 !== this.kG && this.RootItem?.SetUIItemScale(new UE.Vector(this.kG, this.kG, 1)), this.SPe =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.ac = 0, this.Pst = this
                .GetSprite(1), this.yst = 0, this.Pst?.SetFillAmount(0), this.GetItem(2)
                .SetUIActive(!1), this.GetItem(3)
                .SetUIActive(!1), this.GetItem(4)
                .SetUIActive(!1), this.GetUiNiagara(6)
                .SetUIActive(!1), this.GetItem(7)
                .SetAlpha(1), this.GetItem(8)
                .SetUIActive(!1), this.a2d = this.GetSprite(9), this.a2d.SetFillAmount(0), this.X7f = ModelManager_1
                .ModelManager.BattleUiModel.GetRoleSpecialState(4), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.BattleUiRoleSpecialStateChanged, this.zHu)
        }
        OnAfterShow() {
            HeadStateWeaknessItem.cW.Start(), this.SPe?.PlayLevelSequenceByName("Start"), HeadStateWeaknessItem.cW
                .Stop()
        }
        async OnBeforeHideAsync() {
            var t = new CustomPromise_1.CustomPromise;
            await this.SPe?.PlaySequenceAsync("Close", t)
        }
        OnBeforeDestroy() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiRoleSpecialStateChanged, this.zHu),
                this.Kgg(), this.Refresh(void 0), super.OnBeforeDestroy()
        }
        Refresh(t) {
            var i = t?.Id ?? 0;
            i !== this.E0 && (this.YLm(), this.E0 = i, this.$te = t?.CheckGetComponent(186), this.Xte = t
                ?.CheckGetComponent(221), this.m1t = t?.CheckGetComponent(226), i = (t?.CheckGetComponent(0))
                ?.GetBaseInfo()
                ?.Category.MonsterMatchType ?? 3, this.Ymg = HeadStateWeaknessItem.zmg.get(i) ?? CD_BUFF_ID,
                this.jgg = !1), t && this.$te && this.Xte ? (this.zLm(), this.Rjt = this.Xte.HasTag(lockTag),
                this.DP_ = this.Xte.HasTag(fullTag), this.eEc = this.Xte.HasTag(cdTag), this.Dxf = this.Xte
                .HasTag(deBuffTag), this.K7f = this.Xte.HasTag(forbidTag), this.zpm = this.$te.GetCurrentValue(
                    CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUp), this.BY = this.$te
                .GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUpMax), this.Gdl(),
                this.WLm(), this.GetItem(8)
                .SetUIActive(this.eEc), this.xxf()) : (this.Rjt = !1, this.DP_ = !1, this.eEc = !1, this.Dxf = !
                1, this.K7f = !1, this.zpm = 0, this.BY = 0, this.OLm = void 0, this.WLm()), this.Lri()
        }
        zLm() {
            this.$te && (this.$te.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUp, this
                ._yo), this.$te.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUpMax,
                this._yo)), this.mdt(lockTag, this.YAl), this.mdt(fullTag, this.lNu), this.mdt(breakTag, this
                .QLm), this.mdt(cdTag, this.Uxf), this.mdt(deBuffTag, this.Bxf), this.mdt(forbidTag, this.Y7f)
        }
        YLm() {
            this.$te && (this.$te.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_WeaknessBuildUp, this
                ._yo), this.$te.RemoveListener(CharacterAttributeTypes_1.EAttributeId
                .Proto_WeaknessBuildUpMax, this._yo));
            for (const t of this.ldt) t.EndTask();
            this.ldt.length = 0
        }
        mdt(t, i) {
            this.Xte && (t = this.Xte.ListenForTagAddOrRemove(t, i)) && this.ldt.push(t)
        }
        Gdl() {
            let t = 0;
            var i = 1 === (t = 0 < this.BY && 0 < this.zpm ? this.zpm / this.BY : t) || 0 === t ? 0 : .01;
            Math.abs(t - this.yst) > i && (this.yst = t, this.Pst.SetFillAmount(t))
        }
        WLm() {
            let t = 0;
            var i, s;
            this.K7f || this.X7f ? t = 0 : this.Rjt ? t = 5 : this.HLm ? t = this.DP_ ? 4 : 3 : this.DP_ ? t = 2 :
                this.Dxf ? t = 6 : (0 < this.BY && 0 < this.zpm || this.eEc) && (t = 1), this.ac !== t && (i = this
                    .ac, this.ac = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "血条弱点状态改变", [
                        "EntityId", this.E0
                    ], ["state", t]), this.Lri(), HeadStateWeaknessItem.Jmg.Start(), 5 === this.ac ? (this.SPe
                        .StopSequenceByKey("Unlock"), this.SPe.PlayLevelSequenceByName("Lock")) : 5 === i && (this
                        .SPe.StopSequenceByKey("Lock"), this.SPe.PlayLevelSequenceByName("Unlock")), s = 3 === this
                    .ac || 6 === this.ac || 4 === this.ac, !(i = 3 === i || 6 === i || 4 === i) && s ? (this.SPe
                        .StopSequenceByKey("Unbreak"), this.SPe.PlayLevelSequenceByName("Break")) : i && !s && (this
                        .SPe.StopSequenceByKey("Break"), this.SPe.PlayLevelSequenceByName("Unbreak")), 2 === this
                    .ac && (this.SPe.PlayLevelSequenceByName("Full"), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.BattleUiShowWeaknessBreakEffect, !1)), HeadStateWeaknessItem.Jmg.Stop(), this
                    .Lti && this.Kbe(), this.OLm?.())
        }
        IsFullState(t = !0) {
            return 2 === this.ac || !(!t || 4 !== this.ac)
        }
        IsInBreakAnim() {
            return this.jgg
        }
        SetStateChangeCallback(t) {
            this.OLm = t
        }
        xxf() {
            if (this.eEc) {
                let t = 0;
                this.bst && this.m1t?.GetBuffByHandle(this.p2a) || (this.bst = this.m1t?.GetBuffById(this.Ymg), this
                    .p2a = this.bst?.Handle ?? 0);
                var i = 1 === (t = this.bst ? this.bst.GetRemainDuration() / this.bst.Duration : t) || 0 === t ? 0 :
                    .01;
                Math.abs(t - this.Axf) > i && (this.Axf = t, this.a2d.SetFillAmount(t))
            }
        }
        Lri() {
            var t = 0 !== this.ac;
            this.Lti !== t && ((this.Lti = t) ? (this.Kbe(), this.Show()) : this.Hide())
        }
        Tick(t) {
            this.xxf()
        }
        Kbe() {
            var t = 3 === this.ac || 6 === this.ac || 4 === this.ac;
            this.GetItem(2)
                .SetUIActive(1 === this.ac || 2 === this.ac), this.GetItem(3)
                .SetUIActive(t), this.GetItem(4)
                .SetUIActive(t), this.GetItem(5)
                .SetUIActive(5 === this.ac)
        }
        Wgg() {
            this.jgg = !0, this.$gg && (TimerSystem_1.TimerSystem.Remove(this.$gg), this.$gg = void 0), this.$gg =
                TimerSystem_1.TimerSystem.Delay(this.Qgg, 1e3), this.OLm?.()
        }
        Kgg() {
            this.$gg && (this.jgg = !1, TimerSystem_1.TimerSystem.Remove(this.$gg), this.$gg = void 0)
        }
    }(exports.HeadStateWeaknessItem = HeadStateWeaknessItem)
    .cW = Stats_1.Stat.Create("HeadStateWeaknessItemStart"), HeadStateWeaknessItem.Jmg = Stats_1.Stat.Create(
        "HeadStateWeaknessItemRefresh"), HeadStateWeaknessItem.zmg = new Map([
        [0, 3196],
        [1, 3197],
        [2, 3198],
        [3, 3199]
    ]);
//# sourceMappingURL=HeadStateWeaknessItem.js.map
