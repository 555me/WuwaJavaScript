"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DamageView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    DamageUiManager_1 = require("../DamageUiManager"),
    ANIM_TIME = 1200,
    ANIM_SCALE_TIME = 700,
    MOBLIE_FONT_SIZE_SCALE = 1.5,
    CRITICAL_OFFSET_SCALE = 1,
    MERGE_NUM = 10,
    MERGE_PER_TEXT_TIME = 100;
class DamageView extends UiPanelBase_1.UiPanelBase {
        constructor() {
            super(...arguments), this.uFt = Vector_1.Vector.Create(), this.MOm = Vector_1.Vector.Create(), this
                .gX1 = new UE.VectorDouble, this.EOm = Vector2D_1.Vector2D.Create(), this.dFt = void 0, this.CFt =
                void 0, this._Ft = void 0, this.FUn = void 0, this.gFt = void 0, this.pFt = -0, this.Sjs = void 0,
                this.vFt = 0, this.bge = 1, this.tlh = 1, this.r7c = [], this.IOm = -1, this.TOm = !1
        }
        Init() {
            var i = ControllerHolder_1.ControllerHolder.BattleUiControl.Pool.GetDamageView();
            this.CreateByActor(i)
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIText],
                [1, UE.UIItem],
                [2, UE.UIText],
                [3, UE.UINiagara],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIItem],
                [11, UE.UIItem]
            ]
        }
        OnStart() {
            this.dFt = this.GetText(0), this.CFt = this.GetText(2), this.vFt = this.dFt.GetSize(), this.bge = 1,
                this.tlh = 1, Info_1.Info.IsMobilePlatform() && this.RefreshFontSize()
        }
        RefreshFontSize() {
            var i;
            Info_1.Info.IsMobilePlatform() ? (i = Math.floor(this.vFt * MOBLIE_FONT_SIZE_SCALE), this.dFt
                .SetFontSize(i), this.CFt.SetFontSize(i)) : (this.dFt.SetFontSize(this.vFt), this.CFt
                .SetFontSize(this.vFt))
        }
        DestroyOverride() {
            return ControllerHolder_1.ControllerHolder.BattleUiControl.Pool.RecycleDamageView(this.RootActor), !0
        }
        InitializeData(h, a, r, _, o = !1, l = !1, n = !1, E = "", U = 0, g) {
            if (_) {
                DamageView.MFt.Start(), this.TOm = n, this.gFt = _, this.uFt.FromUeVector(a), this.MOm.FromUeVector(
                    r), this.gX1.Set(this.uFt.X, this.uFt.Y, this.uFt.Z);
                var S, a = DamageUiManager_1.DamageUiManager.GetDamageTextAreaById(U),
                    r = UE.LGUIBPLibrary.ConvertWorldPosToLGUIPos(Global_1.Global.CharacterController, this.gX1);
                let i = 0,
                    t = 0,
                    s = 0,
                    e = 0;
                if (e = a ? (i = a.MinDeviationX, t = a.MaxDeviationX, s = a.MinDeviationY, a.MaxDeviationY) : (i =
                        _.MinRandomOffsetX, t = _.MaxRandomOffsetX, s = _.MinRandomOffsetY, _.MaxRandomOffsetY),
                    o && (i *= CRITICAL_OFFSET_SCALE, s *= CRITICAL_OFFSET_SCALE, t *= CRITICAL_OFFSET_SCALE, e *=
                        CRITICAL_OFFSET_SCALE), this.EOm.X = MathUtils_1.MathUtils.GetRandomFloatNumber(i, t), this
                    .EOm.Y = MathUtils_1.MathUtils.GetRandomFloatNumber(s, e), this.RFt(r.X + this.EOm.X, r.Y + this
                        .EOm.Y), this.r7c.length = 0, g) {
                    StringUtils_1.StringUtils.IsEmpty(E) && (U = this.FYg(h), this.r7c.push(l ? "+" + U : U));
                    let i = 0,
                        t = 1;
                    for (const C of g) StringUtils_1.StringUtils.IsEmpty(E) && (C.Damage = Math.floor(Math.abs(C
                        .Damage)), ++t < MERGE_NUM ? (S = this.FYg(C.Damage), this.r7c.push(C.IsCure ? "+" +
                        S : S.toString())) : l ? i += C.Damage : i -= C.Damage);
                    a = this.FYg(i);
                    0 < i ? this.r7c.push("+" + a) : i < 0 && this.r7c.push(a)
                }
                0 < this.r7c.length ? (this.IOm = 0, this.SFt(n, !1, !1), this.yFt(!1), this.IFt(this.r7c[0], !1, !
                        1)) : (this.IOm = -1, _ = !StringUtils_1.StringUtils.IsEmpty(E), r = this.FYg(h), U = _ ?
                        E : l ? "+" + r : r, this.SFt(n, o, _), this.yFt(o), this.IFt(U, o, _)), this.TFt(), this
                    .SetActive(!0), this.dFt.SetAlpha(0), DamageView.MFt.Stop()
            }
        }
        FYg(i) {
            return DamageUiManager_1.DamageUiManager.FormatDamageNumber(i)
        }
        ClearData() {
            this.gFt = void 0, this.Ejs(), this.SetActive(!1), this.SetCriticalNiagaraVisible(!1)
        }
        SFt(i, t, s) {
            this.pFt = ANIM_TIME;
            i = this.gFt.GetSequencePath(i, t, s), t = DamageView.LFt.get(i);
            if (void 0 === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "缺少伤害数字动画", ["sequencePath",
            i]);
            else {
                var e = this.GetItem(t)
                    .GetOwner()
                    .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                    h = (this.Sjs = [], e.Num());
                for (let i = 0; i < h; i++) {
                    var a = e.Get(i);
                    this.Sjs.push(a), a.Play()
                }
            }
        }
        Ejs() {
            if (this.Sjs) {
                this.SetTimeScale(1);
                for (const i of this.Sjs) i.Stop();
                this.Sjs = void 0
            }
        }
        Tick(i) {
            var t;
            this.RootItem && (this.FUn && ((t = this.GetUiNiagara(3))
                    .SetNiagaraSystem(this.FUn), t.ActivateSystem(!0), this.FUn = void 0), 1 === this.bge ||
                this.pFt > ANIM_SCALE_TIME ? this.pFt -= i : (this.pFt -= i * this.bge, this.ilh(this.bge)),
                this.pFt <= 0 ? DamageUiManager_1.DamageUiManager.RemoveDamageView(this) : (-1 !== this.IOm && (
                        t = Math.floor((ANIM_TIME - this.pFt) / MERGE_PER_TEXT_TIME), this.IOm !== t) && (this
                        .IOm = t, this.r7c.length > t) && this.dFt.SetText(this.r7c[t]), this.TOm ? this.bOm() :
                    this.EFt()))
        }
        ilh(i) {
            if (this.tlh !== i && (this.tlh = i, this.Sjs)) {
                for (const s of this.Sjs) {
                    var t = s.GetPlayTween()
                        ?.GetTweener();
                    t && t.SetSpeed(this.tlh)
                }
                i = this.GetUiNiagara(3)
                    ?.GetOwner();
                i && (i.CustomTimeDilation = this.tlh)
            }
        }
        EFt() {
            var i, t = UE.LGUIBPLibrary.ConvertWorldPosToLGUIPos(Global_1.Global.CharacterController, this.gX1);
            t && (i = t.X + this.EOm.X, t = t.Y + this.EOm.Y, this.RFt(i, t))
        }
        bOm() {
            var i, t = UE.LGUIBPLibrary.ConvertWorldPosToLGUIPos(Global_1.Global.CharacterController, this.gX1);
            t && (i = t.X + this.EOm.X, t = t.Y + this.EOm.Y, this.RFt(i, t))
        }
        TFt() {
            var i = DamageUiManager_1.DamageUiManager.TotalDamageViewNum - 1;
            this.RootItem.SetHierarchyIndex(i)
        }
        UFt(i) {
            if (this._Ft !== i) {
                const t = this.GetUiNiagara(3);
                StringUtils_1.StringUtils.IsEmpty(i) ? (this._Ft = void 0, t.DeactivateSystem(), t.SetNiagaraSystem(
                    void 0)) : (this._Ft = i, ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.NiagaraSystem,
                    i => {
                        i?.IsValid() && t && (this.FUn = i)
                    }))
            }
        }
        AFt(i) {
            var t = this.GetItem(4);
            t.IsUIActiveSelf() !== i && t.SetUIActive(i)
        }
        SetCriticalNiagaraVisible(i) {
            var t = this.GetUiNiagara(3);
            t.IsUIActiveSelf() !== i && t.SetUIActive(i)
        }
        IFt(i, t, s) {
            s ? (this.PFt(this.dFt, t), this.CFt.GetText() !== i && LguiUtil_1.LguiUtil.SetLocalText(this.CFt, i),
                this.dFt.IsUIActiveSelf() && this.dFt.SetUIActive(!1), this.CFt.IsUIActiveSelf() || this.CFt
                .SetUIActive(!0)) : (this.PFt(this.dFt, t), this.dFt.GetText() !== i && this.dFt.SetText(i),
                this.dFt.IsUIActiveSelf() || this.dFt.SetUIActive(!0), this.CFt.IsUIActiveSelf() && this.CFt
                .SetUIActive(!1))
        }
        yFt(i) {
            i ? (this.AFt(!0), this.UFt(this.gFt.GetCriticalNiagaraPath())) : this.AFt(!1)
        }
        PFt(i, t) {
            var s = i.GetOwner()
                .GetComponentByClass(UE.UIEffectOutline.StaticClass());
            let e = this.gFt.GetTextColor(),
                h = this.gFt.GetStrokeColor();
            t && (e = this.gFt.GetCriticalTextColor(), h = this.gFt.GetCriticalStrokeColor()), i.GetColor()
                .op_Equality(e) || i.SetColor(e), s.GetOutlineColor()
                .op_Equality(h) || s.SetOutlineColor(h)
        }
        RFt(i, t) {
            this.RootItem.SetAnchorOffsetX(i), this.RootItem.SetAnchorOffsetY(t)
        }
        SetTimeScale(i) {
            1 === (this.bge = i) && this.ilh(1)
        }
    }(exports.DamageView = DamageView)
    .LFt = new Map([
        ["Ani_OwnDamageSequence", 5],
        ["Ani_OwnCriticalDamageSequence", 6],
        ["Ani_MonsterDamageSequence", 7],
        ["Ani_MonsterCriticalDamageSequence", 8],
        ["Ani_BuffSequence", 9],
        ["Ani_SpecialDamage", 10],
        ["Ani_SpecialCriticalDamage", 11]
    ]), DamageView.MFt = Stats_1.Stat.Create("[DamageView]InitializeDamageView");
//# sourceMappingURL=DamageView.js.map
