"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonHeadState = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BuffItemContainer_1 = require("../BuffItemContainer"),
    HeadStateWeaknessItem_1 = require("../Weakness/HeadStateWeaknessItem"),
    HeadStateViewBase_1 = require("./HeadStateViewBase");
class CommonHeadState extends HeadStateViewBase_1.HeadStateViewBase {
    constructor() {
        super(...arguments), this.mkn = new BuffItemContainer_1.BuffItemContainer, this.pnt = 0, this.NOf =
            void 0, this.Qti = void 0, this.OLm = () => {
                this.GLm(), this.FLm()
            }, this.OnAddOrRemoveBuff = (t, e, i, s) => {
                this.HeadStateData.GetEntityId() === t && (i ? this.mkn.AddBuffByCue(e, s, !0) : this.mkn
                    .RemoveBuffByCue(e, s, !0))
            }, this.OnShieldChanged = t => {
                this.RefreshHpAndShield(!1)
            }, this.OnChangeTeam = () => {
                this.Olt()
            }, this.OnLevelChanged = (t, e, i) => {
                this.Olt()
            }, this.OnRoleLevelChange = (t, e, i) => {
                this.Olt()
            }, this.Hnt = new Map
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UINiagara],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qti = new HeadStateWeaknessItem_1.HeadStateWeaknessItem, this.NOf = this.GetItem(8), await this.Qti
            .InitializeAsync(this.NOf, .5)
    }
    ActiveBattleHeadState(t) {
        super.ActiveBattleHeadState(t), this.RefreshHpAndShield(), this.Olt(), this.klt(), this.Flt(), this
        .Vlt(), this.tst(), this.Hlt(), this.NLm(!0)
    }
    OnStart() {
        this.Qnt(), this.pnt = this.GetSprite(2)
            .GetParentAsUIItem()
            .GetWidth(), this.mkn.Init(this.GetItem(5), void 0, !0)
    }
    OnBeforeDestroy() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[CommonHeadState]销毁血条"), this.Qti && (this.Qti
            .Destroy(), this.Qti = void 0)
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var t = this.GetItem(7);
        this.ExtraItem ? (this.ExtraItem.GetRootItem()
            .SetUIParent(t), t?.SetUIActive(!0)) : t?.SetUIActive(!1)
    }
    ResetBattleHeadState() {
        this.mkn.ClearAll(), this.Qti?.Refresh(void 0), super.ResetBattleHeadState()
    }
    NLm(t = !1) {
        this.GetUiNiagara(11)
            .SetUIActive(!1), this.Qti && (this.Qti.Refresh(this.HeadStateData?.GetEntity()), this.GLm(), this
                .FLm(t), this.Qti.SetStateChangeCallback(this.OLm))
    }
    GLm() {
        this.Qti && this.Qti.IsFullState() && this.GetSprite(10)
            .SetFillAmount(this.CurrentBarPercent)
    }
    FLm(t = !1) {
        this.Qti.IsInBreakAnim() ? (this.GetItem(9)
                .SetUIActive(!0), t || this.bnt(13)) : this.Qti.IsFullState() ? (this.GetItem(9)
                .SetUIActive(!0), t || this.bnt(12)) : this.GetItem(9)
            .SetUIActive(!1)
    }
    GetResourceId() {
        return "UiItem_LittleMonsterState_Prefab"
    }
    OnRefresh(t, e, i) {
        super.OnRefresh(t, e, i), this.IsActivated && (this.klt(), this.Flt(), this.Vlt(), this.jlt(i), this.Qti
            ?.Tick(i))
    }
    tst() {
        var t;
        this.HeadStateData ? (t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(this.HeadStateData
            .GetEntityId()), this.mkn.RefreshBuff(t)) : this.mkn.ClearAll()
    }
    Hlt() {
        var t = this.GetHpColor();
        t && (t = UE.Color.FromHex(t), this.GetSprite(0)
            ?.SetColor(t))
    }
    klt() {
        var t = this.IsDetailVisible();
        this.GetItem(4)
            .SetUIActive(t), this.ExtraItem?.SetUiActive(t), this.NOf.SetUIActive(t)
    }
    Flt() {
        var t = this.IsLevelTextVisible();
        this.GetText(3)
            .SetUIActive(t)
    }
    Vlt() {
        var t = this.IsBuffVisible();
        this.GetItem(5)
            .SetUIActive(t)
    }
    jlt(t) {
        this.IsBuffVisible() && this.mkn.Tick(t)
    }
    RefreshHpAndShield(t = !1) {
        var [e, i] = this.GetHpAndShieldPercent();
        this.Cst(e), this.gst(i), t ? this.PlayBarAnimation(e) : this.StopBarLerpAnimation(), this.GLm()
    }
    OnBeginBarAnimation(t) {
        this.ast(t)
    }
    StopBarLerpAnimation() {
        super.StopBarLerpAnimation(), this.GetSprite(1)
            .SetUIActive(!1)
    }
    OnLerpBarBufferPercent(t) {
        this.ast(t)
    }
    Cst(t) {
        this.GetSprite(0)
            .SetFillAmount(t)
    }
    ast(t) {
        var e = this.GetSprite(1),
            e = (e.SetFillAmount(t), e.IsUIActiveSelf() || e.SetUIActive(!0), this.GetSprite(2));
        e.SetStretchLeft(this.pnt * this.CurrentBarPercent - 2), e.SetStretchRight(this.pnt * (1 - t) - 2)
    }
    gst(t) {
        var e = this.GetSprite(6);
        0 < t ? (e.SetFillAmount(t), e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    OnHealthChanged() {
        this.RefreshHpAndShield(!0)
    }
    Olt() {
        var t, e, i;
        this.HeadStateData && (t = this.GetLevel(), e = this.GetText(3), i = ConfigManager_1.ConfigManager
            .BattleUiConfig.GetThreadColor(t, this.HeadStateData.Camp), e.SetColor(UE.Color.FromHex(i)),
            LguiUtil_1.LguiUtil.SetLocalText(e, "LevelShow", t))
    }
    RefreshOnCampChanged() {
        this.Olt(), this.Hlt()
    }
    Qnt() {
        this.Est(12), this.Est(13)
    }
    Est(t) {
        var e = [],
            i = this.GetItem(t)
            .GetOwner()
            .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
            s = i.Num();
        for (let t = 0; t < s; t++) e.push(i.Get(t));
        this.Hnt.set(t, e)
    }
    bnt(t) {
        t = this.Hnt.get(t);
        if (t)
            for (const e of t) e.Play()
    }
}
exports.CommonHeadState = CommonHeadState;
//# sourceMappingURL=CommonHeadState.js.map
